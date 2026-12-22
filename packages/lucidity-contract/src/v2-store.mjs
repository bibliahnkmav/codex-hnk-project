import { createHash, randomUUID } from 'node:crypto';
import { DatabaseSync, backup as sqliteBackup } from 'node:sqlite';
import { resolve } from 'node:path';

export class LucidityStoreError extends Error {
  constructor(code, message, details = {}) { super(message); this.name = 'LucidityStoreError'; this.code = code; this.details = details; }
}
const fail = (c,m,d) => { throw new LucidityStoreError(c,m,d); };
const need = (v,c,m,d) => { if (!v) fail(c,m,d); };
const obj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const eq = (a,b) => canonicalizeJcs(a) === canonicalizeJcs(b);
const clone = v => JSON.parse(JSON.stringify(v));

function unicodeOk(s) {
  for (let i=0;i<s.length;i++) {
    const n=s.charCodeAt(i);
    if (n>=0xd800 && n<=0xdbff) { const x=s.charCodeAt(++i); if (!(x>=0xdc00 && x<=0xdfff)) return false; }
    else if (n>=0xdc00 && n<=0xdfff) return false;
  }
  return true;
}
/** RFC 8785 JCS for I-JSON values; object keys sort by UTF-16 code units. */
export function canonicalizeJcs(value) {
  function walk(v,p) {
    if (v===null) return 'null';
    if (typeof v==='string') { need(unicodeOk(v),'JCS_INVALID_UNICODE','Invalid Unicode at '+p); return JSON.stringify(v); }
    if (typeof v==='boolean') return v?'true':'false';
    if (typeof v==='number') { need(Number.isFinite(v),'JCS_INVALID_NUMBER','Non-finite number at '+p); return JSON.stringify(v); }
    if (Array.isArray(v)) { const parts=[]; for(let i=0;i<v.length;i++){need(Object.hasOwn(v,i),'JCS_SPARSE_ARRAY','Sparse array at '+p);parts.push(walk(v[i],p+'['+i+']'));} return '['+parts.join(',')+']'; }
    need(obj(v),'JCS_UNSUPPORTED_VALUE','Unsupported JSON value at '+p);
    const proto=Object.getPrototypeOf(v); need(proto===Object.prototype||proto===null,'JCS_UNSUPPORTED_OBJECT','Non-JSON object at '+p);
    return '{'+Object.keys(v).sort().map(k=>{
      need(unicodeOk(k),'JCS_INVALID_UNICODE','Invalid key at '+p);
      const d=Object.getOwnPropertyDescriptor(v,k); need(d&&Object.hasOwn(d,'value'),'JCS_ACCESSOR_PROPERTY','Accessor property at '+p);
      return JSON.stringify(k)+':'+walk(d.value,p+'.'+k);
    }).join(',')+'}';
  }
  return walk(value,'$');
}
export function lucidityStateDigest(record) {
  return 'sha256:'+createHash('sha256').update(Buffer.from(canonicalizeJcs(record),'utf8')).digest('hex');
}
export function generateLucidityId(domain,kind) {
  need(typeof domain==='string'&&/^[a-z0-9][a-z0-9._-]*$/i.test(domain),'INVALID_DOMAIN','Invalid ID domain.');
  need(kind==='record'||kind==='event','INVALID_ID_KIND','ID kind must be record or event.');
  return 'hnk:'+domain+':'+kind+':'+randomUUID();
}
function pointer(path) {
  need(typeof path==='string'&&path.startsWith('/'),'INVALID_JSON_POINTER','Change path must be a non-root JSON Pointer.');
  return path.slice(1).split('/').map(s=>{need(!/~(?![01])/.test(s),'INVALID_JSON_POINTER','Invalid JSON Pointer escape.');return s.replace(/~1/g,'/').replace(/~0/g,'~');});
}
function get(root,keys) {
  let v=root; for(const k of keys){need(v!==null&&typeof v==='object'&&Object.hasOwn(v,k),'CHANGE_PATH_MISSING','Missing change path.');v=v[k];} return v;
}
export function applyLucidityChangeSet(source,changes) {
  need(Array.isArray(changes)&&changes.length>0,'CHANGESET_EMPTY','changeSet must not be empty.');
  const root=clone(source), seen=new Set();
  for(const c of changes){
    need(!seen.has(c.path),'CHANGE_PATH_DUPLICATE','Duplicate change path: '+c.path); seen.add(c.path);
    const keys=pointer(c.path), key=keys.at(-1); let parent=root;
    for(const part of keys.slice(0,-1)) parent=get(parent,[part]);
    need(parent!==null&&typeof parent==='object','CHANGE_PARENT_INVALID','Invalid change parent.');
    const arr=Array.isArray(parent);
    if(c.operation==='ADD'){
      if(arr){const i=key==='-'?parent.length:Number(key);need(Number.isInteger(i)&&i>=0&&i<=parent.length&&(key==='-'||String(i)===key),'CHANGE_ARRAY_INDEX','Invalid array index.');parent.splice(i,0,clone(c.after));}
      else {need(!Object.hasOwn(parent,key),'CHANGE_ADD_EXISTS','ADD target exists.');Object.defineProperty(parent,key,{value:clone(c.after),enumerable:true,writable:true,configurable:true});}
    } else if(c.operation==='REPLACE'||c.operation==='REMOVE'){
      const old=get(root,keys); need(eq(old,c.before),'CHANGE_BEFORE_MISMATCH','Change before value mismatch.');
      if(arr){need(/^(0|[1-9]\d*)$/.test(key)&&Number(key)<parent.length,'CHANGE_ARRAY_INDEX','Invalid array index.');if(c.operation==='REMOVE')parent.splice(Number(key),1);else parent[Number(key)]=clone(c.after);}
      else if(c.operation==='REMOVE')delete parent[key]; else parent[key]=clone(c.after);
    } else fail('CHANGE_OPERATION_INVALID','Unsupported change operation.');
  }
  return root;
}
function validate(fn,value,label){const r=fn(value);if(r===true||r?.valid===true)return;fail('SCHEMA_VALIDATION_FAILED',label+' failed schema validation.',{errors:r?.errors??fn.errors??[]});}
function hashPayload(record,event,context={}){return lucidityStateDigest({record,event,context});}

export class LuciditySqliteStore {
  #db;
  #path;
  constructor({path,validateRecord,validateEvent,busyTimeoutMs=5000}) {
    need(typeof path==='string'&&path.length,'STORE_PATH_REQUIRED','Database path required.');
    need(Number.isSafeInteger(busyTimeoutMs)&&busyTimeoutMs>=0,'INVALID_BUSY_TIMEOUT','busyTimeoutMs must be a non-negative safe integer.');
    need(typeof validateRecord==='function'&&typeof validateEvent==='function','VALIDATORS_REQUIRED','Record/Event validators required.');
    this.validateRecord=validateRecord;this.validateEvent=validateEvent;this.#path=path===':memory:'?path:resolve(path);
    this.#db=new DatabaseSync(this.#path,{timeout:busyTimeoutMs,enableForeignKeyConstraints:true});
    this.#db.exec('PRAGMA foreign_keys=ON; PRAGMA recursive_triggers=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout='+Math.max(0,Math.trunc(busyTimeoutMs))+';');
    this.#db.exec(`
      CREATE TABLE IF NOT EXISTS id_registry(id TEXT PRIMARY KEY,entity_type TEXT NOT NULL CHECK(entity_type IN ('RECORD','EVENT')),registered_at TEXT NOT NULL) STRICT;
      CREATE TABLE IF NOT EXISTS records(record_id TEXT PRIMARY KEY REFERENCES id_registry(id),body_json TEXT NOT NULL,version INTEGER NOT NULL CHECK(version>=1),state_digest TEXT NOT NULL,updated_at TEXT NOT NULL) STRICT;
      CREATE TABLE IF NOT EXISTS events(event_id TEXT PRIMARY KEY REFERENCES id_registry(id),record_id TEXT NOT NULL REFERENCES records(record_id),event_sequence INTEGER NOT NULL CHECK(event_sequence>=1),body_json TEXT NOT NULL,after_digest TEXT NOT NULL,UNIQUE(record_id,event_sequence)) STRICT;
      CREATE TABLE IF NOT EXISTS idempotency(idempotency_key TEXT PRIMARY KEY,payload_digest TEXT NOT NULL,result_json TEXT NOT NULL,created_at TEXT NOT NULL) STRICT;
      CREATE TABLE IF NOT EXISTS checkpoints(record_id TEXT NOT NULL REFERENCES records(record_id),event_sequence INTEGER NOT NULL,record_version INTEGER NOT NULL,state_digest TEXT NOT NULL,body_json TEXT NOT NULL,created_at TEXT NOT NULL,PRIMARY KEY(record_id,event_sequence)) STRICT;
      CREATE TRIGGER IF NOT EXISTS events_no_update BEFORE UPDATE ON events BEGIN SELECT RAISE(ABORT,'EVENTS_APPEND_ONLY'); END;
      CREATE TRIGGER IF NOT EXISTS events_no_delete BEFORE DELETE ON events BEGIN SELECT RAISE(ABORT,'EVENTS_APPEND_ONLY'); END;
      CREATE TRIGGER IF NOT EXISTS events_no_duplicate_insert BEFORE INSERT ON events WHEN EXISTS(SELECT 1 FROM events WHERE event_id=NEW.event_id OR (record_id=NEW.record_id AND event_sequence=NEW.event_sequence)) BEGIN SELECT RAISE(ABORT,'EVENTS_APPEND_ONLY'); END;
    `);
  }
  close(){this.#db.close();}
  tx(fn){this.#db.exec('BEGIN IMMEDIATE');try{const v=fn();this.#db.exec('COMMIT');return v;}catch(e){if(this.#db.isTransaction)this.#db.exec('ROLLBACK');throw e;}}
  idem(key,digest){const r=this.#db.prepare('SELECT payload_digest,result_json FROM idempotency WHERE idempotency_key=?').get(key);if(!r)return null;need(r.payload_digest===digest,'IDEMPOTENCY_KEY_REUSED','Idempotency key reused with different content.');return {...JSON.parse(r.result_json),replayed:true};}
  saveIdem(key,digest,result,now){this.#db.prepare('INSERT INTO idempotency VALUES(?,?,?,?)').run(key,digest,JSON.stringify(result),now);}
  register(id,type,now){try{this.#db.prepare('INSERT INTO id_registry VALUES(?,?,?)').run(id,type,now);}catch(e){if(String(e.message).includes('UNIQUE'))fail('ID_COLLISION','Identifier already registered: '+id);throw e;}}
  createRecord(record,event,{idempotencyKey}={}) {
    need(typeof idempotencyKey==='string'&&idempotencyKey.length,'IDEMPOTENCY_KEY_REQUIRED','idempotencyKey required.');
    validate(this.validateRecord,record,'Record');validate(this.validateEvent,event,'Event');
    const pd=hashPayload(record,event),now=new Date().toISOString();
    return this.tx(()=>{
      const prior=this.idem(idempotencyKey,pd);if(prior)return prior;
      need(event.eventType==='RECORD_CREATED'&&event.beforeVersion===null&&event.afterVersion===1&&event.eventSequence===1&&event.beforeDigest===null,'CREATE_EVENT_INVALID','Invalid creation event.');
      need(record.recordId===event.recordId&&record.audit.version===1,'RECORD_ID_OR_VERSION_INVALID','Initial Record identity/version invalid.');
      need(event.afterDigest===lucidityStateDigest(record),'AFTER_DIGEST_MISMATCH','Creation digest mismatch.');
      need(eq(applyLucidityChangeSet({},event.changeSet),record),'CHANGESET_RESULT_MISMATCH','Creation changeSet mismatch.');
      this.register(record.recordId,'RECORD',now);this.register(event.eventId,'EVENT',now);
      this.#db.prepare('INSERT INTO records VALUES(?,?,?,?,?)').run(record.recordId,canonicalizeJcs(record),1,event.afterDigest,now);
      this.#db.prepare('INSERT INTO events VALUES(?,?,?,?,?)').run(event.eventId,record.recordId,1,canonicalizeJcs(event),event.afterDigest);
      const result={recordId:record.recordId,eventId:event.eventId,version:1,eventSequence:1,stateDigest:event.afterDigest,replayed:false};
      this.saveIdem(idempotencyKey,pd,result,now);return result;
    });
  }
  appendEvent(next,event,{idempotencyKey,expectedVersion,expectedDigest}={}) {
    need(typeof idempotencyKey==='string'&&idempotencyKey.length,'IDEMPOTENCY_KEY_REQUIRED','idempotencyKey required.');
    validate(this.validateRecord,next,'Record');validate(this.validateEvent,event,'Event');
    const pd=hashPayload(next,event,{expectedVersion,expectedDigest}),now=new Date().toISOString();
    return this.tx(()=>{
      const prior=this.idem(idempotencyKey,pd);if(prior)return prior;
      const row=this.#db.prepare('SELECT body_json,version,state_digest FROM records WHERE record_id=?').get(event.recordId);
      need(row,'RECORD_NOT_FOUND','Record not found.');
      const current=JSON.parse(row.body_json);
      need(expectedVersion===row.version&&expectedDigest===row.state_digest,'STALE_WRITE','Expected version/digest is stale.',{currentVersion:row.version,currentDigest:row.state_digest});
      need(event.eventType!=='RECORD_CREATED'&&next.recordId===event.recordId,'RECORD_ID_MISMATCH','Record identity cannot change.');
      need(event.beforeVersion===row.version&&event.afterVersion===row.version+1,'VERSION_CHAIN_INVALID','Event version chain invalid.');
      const seq=this.#db.prepare('SELECT COALESCE(MAX(event_sequence),0) AS n FROM events WHERE record_id=?').get(event.recordId).n;
      need(event.eventSequence===seq+1,'EVENT_SEQUENCE_INVALID','Event sequence not contiguous.');
      need(event.beforeDigest===row.state_digest,'BEFORE_DIGEST_MISMATCH','beforeDigest mismatch.');
      need(next.audit.version===event.afterVersion,'RECORD_VERSION_MISMATCH','Record audit.version mismatch.');
      need(event.afterDigest===lucidityStateDigest(next),'AFTER_DIGEST_MISMATCH','afterDigest mismatch.');
      need(eq(applyLucidityChangeSet(current,event.changeSet),next),'CHANGESET_RESULT_MISMATCH','changeSet does not produce next Record.');
      this.register(event.eventId,'EVENT',now);
      this.#db.prepare('INSERT INTO events VALUES(?,?,?,?,?)').run(event.eventId,event.recordId,event.eventSequence,canonicalizeJcs(event),event.afterDigest);
      this.#db.prepare('UPDATE records SET body_json=?,version=?,state_digest=?,updated_at=? WHERE record_id=?').run(canonicalizeJcs(next),event.afterVersion,event.afterDigest,now,event.recordId);
      const result={recordId:event.recordId,eventId:event.eventId,version:event.afterVersion,eventSequence:event.eventSequence,stateDigest:event.afterDigest,replayed:false};
      this.saveIdem(idempotencyKey,pd,result,now);return result;
    });
  }
  getRecord(id){const r=this.#db.prepare('SELECT body_json,version,state_digest FROM records WHERE record_id=?').get(id);return r?{record:JSON.parse(r.body_json),version:r.version,stateDigest:r.state_digest}:null;}
  listEvents(id){return this.#db.prepare('SELECT body_json FROM events WHERE record_id=? ORDER BY event_sequence').all(id).map(r=>JSON.parse(r.body_json));}
  replay(id){
    const events=this.listEvents(id);need(events.length,'RECORD_NOT_FOUND','No events for Record.');
    let state={},digest=null,version=0,sequence=0;
    for(const event of events){
      validate(this.validateEvent,event,'Stored Event');sequence++;
      need(event.recordId===id&&event.eventSequence===sequence,'REPLAY_SEQUENCE_INVALID','Replay sequence mismatch.');
      need(event.beforeVersion===(version===0?null:version)&&event.afterVersion===version+1,'REPLAY_VERSION_INVALID','Replay version mismatch.');
      need(event.beforeDigest===digest,'REPLAY_DIGEST_CHAIN_INVALID','Replay digest chain mismatch.');
      state=applyLucidityChangeSet(state,event.changeSet);validate(this.validateRecord,state,'Replayed Record');
      digest=lucidityStateDigest(state);need(event.afterDigest===digest,'REPLAY_AFTER_DIGEST_INVALID','Replay afterDigest mismatch.');version=event.afterVersion;
    }
    const current=this.getRecord(id);
    need(current&&current.version===version&&current.stateDigest===digest&&eq(current.record,state),'REPLAY_CURRENT_STATE_MISMATCH','Replay differs from current Record.');
    return {record:state,version,eventSequence:sequence,stateDigest:digest};
  }
  replayFromCheckpoint(id,eventSequence) {
    const checkpoint=this.#db.prepare('SELECT * FROM checkpoints WHERE record_id=? AND event_sequence=?').get(id,eventSequence);
    if(!checkpoint) return {...this.replay(id),checkpointUsed:false,checkpointFallback:'CHECKPOINT_NOT_FOUND'};
    const eventAtCheckpoint=this.#db.prepare('SELECT body_json FROM events WHERE record_id=? AND event_sequence=?').get(id,eventSequence);
    let state;
    try { state=JSON.parse(checkpoint.body_json); } catch { return {...this.replay(id),checkpointUsed:false,checkpointFallback:'CHECKPOINT_JSON_INVALID'}; }
    const checkpointEvent=eventAtCheckpoint?JSON.parse(eventAtCheckpoint.body_json):null;
    const checkpointValid=Boolean(
      checkpointEvent &&
      checkpointEvent.recordId===id &&
      checkpointEvent.eventSequence===eventSequence &&
      checkpointEvent.afterVersion===checkpoint.record_version &&
      checkpointEvent.afterDigest===checkpoint.state_digest &&
      state.recordId===id &&
      state.audit?.version===checkpoint.record_version &&
      lucidityStateDigest(state)===checkpoint.state_digest
    );
    if(!checkpointValid) return {...this.replay(id),checkpointUsed:false,checkpointFallback:'CHECKPOINT_INVALID'};

    let version=checkpoint.record_version,sequence=eventSequence,digest=checkpoint.state_digest;
    const later=this.#db.prepare('SELECT body_json FROM events WHERE record_id=? AND event_sequence>? ORDER BY event_sequence').all(id,eventSequence);
    for(const row of later) {
      const event=JSON.parse(row.body_json);
      validate(this.validateEvent,event,'Stored Event');
      sequence++;
      need(event.recordId===id&&event.eventSequence===sequence,'REPLAY_SEQUENCE_INVALID','Replay sequence mismatch after checkpoint.');
      need(event.beforeVersion===version&&event.afterVersion===version+1,'REPLAY_VERSION_INVALID','Replay version mismatch after checkpoint.');
      need(event.beforeDigest===digest,'REPLAY_DIGEST_CHAIN_INVALID','Replay digest mismatch after checkpoint.');
      state=applyLucidityChangeSet(state,event.changeSet);
      validate(this.validateRecord,state,'Replayed Record');
      digest=lucidityStateDigest(state);
      need(event.afterDigest===digest,'REPLAY_AFTER_DIGEST_INVALID','Replay afterDigest mismatch after checkpoint.');
      version=event.afterVersion;
    }
    const current=this.getRecord(id);
    need(current&&current.version===version&&current.stateDigest===digest&&eq(current.record,state),'REPLAY_CURRENT_STATE_MISMATCH','Checkpoint replay differs from current Record.');
    return {record:state,version,eventSequence:sequence,stateDigest:digest,checkpointUsed:true,checkpointSequence:eventSequence};
  }
  createCheckpoint(id){
    const r=this.replay(id),now=new Date().toISOString();
    this.tx(()=>this.#db.prepare('INSERT OR REPLACE INTO checkpoints VALUES(?,?,?,?,?,?)').run(id,r.eventSequence,r.version,r.stateDigest,canonicalizeJcs(r.record),now));
    return {recordId:id,eventSequence:r.eventSequence,version:r.version,stateDigest:r.stateDigest};
  }
  async backupTo(destination) {
    need(typeof destination==='string'&&destination.length>0,'BACKUP_PATH_REQUIRED','Backup destination is required.');
    need(destination!==':memory:'&&(this.#path===':memory:'||resolve(destination)!==this.#path),'BACKUP_DESTINATION_IS_SOURCE','Backup destination must differ from the active database path.');
    return sqliteBackup(this.#db,destination);
  }
  verifyCheckpoints(id){
    const rows=this.#db.prepare('SELECT * FROM checkpoints WHERE record_id=? ORDER BY event_sequence').all(id),events=this.listEvents(id);
    return rows.map(row=>{const body=JSON.parse(row.body_json),event=events[row.event_sequence-1];return {eventSequence:row.event_sequence,valid:Boolean(event&&event.eventSequence===row.event_sequence&&event.afterDigest===row.state_digest&&lucidityStateDigest(body)===row.state_digest&&body.audit.version===row.record_version),stateDigest:row.state_digest};});
  }
}
