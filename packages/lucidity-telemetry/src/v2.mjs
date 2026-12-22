import { canonicalizeJcs, lucidityStateDigest } from '@hnk/lucidity-contract/v2-store';

function need(value,message){if(!value)throw new TypeError(message);}
function escapePointer(value){return String(value).replace(/~/g,'~0').replace(/\//g,'~1');}
function equal(a,b){return canonicalizeJcs(a)===canonicalizeJcs(b);}

function diff(previous,next,path='',changes=[]){
  if(equal(previous,next))return changes;
  const previousObject=previous!==null&&typeof previous==='object'&&!Array.isArray(previous);
  const nextObject=next!==null&&typeof next==='object'&&!Array.isArray(next);
  if(previousObject&&nextObject){
    const keys=[...new Set([...Object.keys(previous),...Object.keys(next)])].sort();
    for(const key of keys){
      const child=path+'/'+escapePointer(key);
      if(!Object.hasOwn(previous,key))changes.push({path:child,operation:'ADD',after:next[key]});
      else if(!Object.hasOwn(next,key))changes.push({path:child,operation:'REMOVE',before:previous[key]});
      else diff(previous[key],next[key],child,changes);
    }
  }else{
    need(path.length>0,'CHANGESET_ROOT_REPLACEMENT_UNSUPPORTED');
    changes.push({path,operation:'REPLACE',before:previous,after:next});
  }
  return changes;
}

function creationChanges(record){
  return Object.keys(record).sort().map(key=>({path:'/'+escapePointer(key),operation:'ADD',after:record[key]}));
}

/** Build a V2 event from exact before/after snapshots; persistence remains the Store's responsibility. */
export function createLucidityV2Event({
  eventId,eventType,recordId,subject,actor,occurredAt,reason,
  previousRecord=null,nextRecord,eventSequence,causationId=null,correlationId=null,references=[]
}){
  need(typeof eventId==='string'&&eventId.length>0,'eventId required');
  need(typeof recordId==='string'&&recordId.length>0,'recordId required');
  need(actor&&typeof actor.actorId==='string'&&actor.actorId.length>0,'actor.actorId required');
  need(['HUMAN','SYSTEM','SERVICE'].includes(actor.actorType),'actor.actorType invalid');
  need(typeof occurredAt==='string'&&occurredAt.length>0,'occurredAt required');
  need(typeof reason==='string'&&reason.trim().length>0,'reason required');
  need(nextRecord&&nextRecord.recordId===recordId,'next Record identity mismatch');
  const creating=previousRecord===null;
  if(creating){
    need(eventType==='RECORD_CREATED'&&eventSequence===1,'creation event must be RECORD_CREATED sequence 1');
    need(nextRecord.audit.version===1,'created Record must have version 1');
  }else{
    need(eventType!=='RECORD_CREATED','RECORD_CREATED cannot mutate an existing Record');
    need(previousRecord.recordId===recordId,'previous Record identity mismatch');
    need(nextRecord.audit.version===previousRecord.audit.version+1,'Record version must increment by one');
    need(Number.isSafeInteger(eventSequence)&&eventSequence>=2,'mutation event sequence must be at least 2');
  }
  const changeSet=creating?creationChanges(nextRecord):diff(previousRecord,nextRecord);
  need(changeSet.length>0,'event changeSet cannot be empty');
  return Object.freeze({
    schemaVersion:'HNK-LUCIDITY-EVENT-V2',
    eventId,eventType,recordId,
    ...(subject?{subject:{subjectId:subject.subjectId,subjectType:subject.subjectType}}:{}),
    actor:{actorId:actor.actorId,actorType:actor.actorType},
    occurredAt,causationId,correlationId,reason,
    beforeVersion:creating?null:previousRecord.audit.version,
    afterVersion:nextRecord.audit.version,
    changeSet,
    ...(references.length?{references:[...references]}:{}),
    eventSequence,
    beforeDigest:creating?null:lucidityStateDigest(previousRecord),
    afterDigest:lucidityStateDigest(nextRecord)
  });
}
