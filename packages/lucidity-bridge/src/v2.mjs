import { validateClaimDossier } from '@hnk/claim-dossier';
import { validateEvidenceReviewGate, verifyEvidenceReviewGate } from '@hnk/evidence-review-gate';
import { generateLucidityId, lucidityStateDigest } from '@hnk/lucidity-contract/v2-store';
import { createLucidityV2Event } from '@hnk/lucidity-telemetry/v2';

export const HNK_LUCIDITY_BRIDGE_V2_ID = 'HNK_LUCIDITY_EVIDENCE_BRIDGE_V2';
const ORIGIN = 'HNK_CLAIM_DOSSIER_V1';
const ENTERED_BY = 'HNK_LUCIDITY_BRIDGE_V2';

function need(value,code,message){if(!value){const error=new TypeError(message);error.code=code;throw error;}}
function validateWith(validators,record,event){
  const r=validators.validateRecord(record);
  need(r===true||r?.valid===true,'RECORD_V2_INVALID','Generated Record V2 failed schema validation: '+JSON.stringify(r?.errors??[]));
  const e=validators.validateEvent(event);
  need(e===true||e?.valid===true,'EVENT_V2_INVALID','Generated Event V2 failed schema validation: '+JSON.stringify(e?.errors??[]));
}
function ref(refType,refId,{version,digest}={}){
  return {refType,refId,...(version?{version}:{}),...(digest?{digest}:{})};
}
function validateDossier(dossier){
  const result=validateClaimDossier(dossier);
  need(result.ok,'CLAIM_DOSSIER_INVALID','Invalid Claim Dossier: '+result.issues.join('; '));
}
function validateGate(gate,dossier){
  const validation=validateEvidenceReviewGate(gate);
  need(validation.ok,'REVIEW_GATE_INVALID','Invalid Human Evidence Review Gate: '+validation.issues.join('; '));
  const binding=verifyEvidenceReviewGate(gate,dossier);
  need(binding.ok,'REVIEW_GATE_MISMATCH','Review Gate does not bind to this Claim Dossier: '+binding.issues.join('; '));
}
function requireWriteContext({store,validators,eventId,occurredAt,reason,idempotencyKey}){
  need(store&&typeof store.getRecord==='function'&&typeof store.createRecord==='function'&&typeof store.appendEvent==='function','STORE_REQUIRED','LuciditySqliteStore is required.');
  need(validators&&typeof validators.validateRecord==='function'&&typeof validators.validateEvent==='function','VALIDATORS_REQUIRED','V2 schema validators are required.');
  need(typeof eventId==='string'&&eventId.length>0,'EVENT_ID_REQUIRED','A stable V2 eventId is required for idempotent retries.');
  need(typeof occurredAt==='string'&&occurredAt.length>0,'OCCURRED_AT_REQUIRED','Event occurredAt is required; no current-time fallback is applied.');
  need(typeof reason==='string'&&reason.trim().length>0,'EVENT_REASON_REQUIRED','Event reason is required.');
  need(typeof idempotencyKey==='string'&&idempotencyKey.length>0,'IDEMPOTENCY_KEY_REQUIRED','idempotencyKey is required.');
}
function sourceRefs(dossier){
  return [
    ref('CLAIM_DOSSIER',dossier.claim_id,{version:dossier.dossier_version,digest:dossier.dossier_digest}),
    ref('SOURCE',dossier.synthesis_binding.synthesis_key,{version:'1.0.0',digest:dossier.synthesis_binding.synthesis_digest})
  ];
}
function makeRecord(dossier,gate,recordId){
  const sources=sourceRefs(dossier);
  const evidence=dossier.evidence_links.map(link=>ref('EVIDENCE',link.link_id,{digest:link.metric_signature_digest}));
  const reviews=gate?[ref('REVIEW',gate.gate_id,{version:gate.gate_version,digest:gate.gate_digest})]:[];
  return {
    schemaVersion:'HNK-LUCIDITY-RECORD-V2',
    recordId,
    subject:{subjectId:dossier.claim_id,subjectType:'claim'},
    kind:'UNRESOLVED',
    statement:dossier.statement,
    epistemic:{
      epistemicStatus:'NOT_ASSESSED',
      belief:'NOT_ASSESSED_BY_BRIDGE: the source does not declare a belief assessment.',
      doubt:'NOT_ASSESSED_BY_BRIDGE: the source does not declare a doubt assessment.',
      proofScope:'NONE',
      evidenceRefs:evidence
    },
    provenance:{
      origin:ORIGIN,
      author:dossier.authored_by,
      enteredBy:ENTERED_BY,
      recordedAt:dossier.created_at,
      sourceRefs:sources
    },
    references:{sources,practices:[],evidence,interpretations:[],contestations:[],reviews,canon:[]},
    reviewStatus:gate?'PENDING':'NOT_SUBMITTED',
    authorityStatus:'NONE',
    lifecycleStatus:'ACTIVE',
    audit:{createdAt:dossier.created_at,version:1,createdFrom:'ADAPTER'}
  };
}

/** Generate stable command identifiers once and reuse them for retries with the same idempotency key. */
export function createLucidityV2CommandIds(domain='claim-dossier'){
  return Object.freeze({
    recordId:generateLucidityId(domain,'record'),
    eventId:generateLucidityId(domain,'event')
  });
}

/** Persist a new V2 Record and its RECORD_CREATED Event from a validated dossier. */
export function createLucidityV2FromClaimDossier(dossier,gate,{
  store,validators,recordId,eventId,occurredAt,reason,idempotencyKey,causationId=null,correlationId=null
}={}){
  validateDossier(dossier);
  if(gate){validateGate(gate,dossier);need(gate.status==='PENDING_HUMAN_REVIEW'&&gate.review===null,'INITIAL_GATE_NOT_PENDING','Creation accepts only a pending review gate; record the human review as a separate Event.');}
  requireWriteContext({store,validators,eventId,occurredAt,reason,idempotencyKey});
  need(typeof recordId==='string'&&recordId.startsWith('hnk:')&&recordId.length>10,'RECORD_ID_REQUIRED','A namespaced Record ID generated for this command is required.');
  const record=makeRecord(dossier,gate,recordId);
  const event=createLucidityV2Event({
    eventId,eventType:'RECORD_CREATED',recordId,subject:record.subject,
    actor:{actorId:ENTERED_BY,actorType:'SERVICE'},occurredAt,reason,
    nextRecord:record,eventSequence:1,causationId,correlationId,
    references:record.references.sources.concat(record.references.evidence,...record.references.reviews)
  });
  validateWith(validators,record,event);
  const result=store.createRecord(record,event,{idempotencyKey});
  return Object.freeze({record,event,result});
}

/** Append a human review Event; review completion never changes authorityStatus. */
export function recordLucidityV2HumanReview(recordId,dossier,gate,{
  store,validators,eventId,occurredAt,reason,idempotencyKey,causationId=null,correlationId=null
}={}){
  validateDossier(dossier);validateGate(gate,dossier);
  need(gate.status==='REVIEWED'&&gate.review?.human_decision===true,'HUMAN_REVIEW_REQUIRED','A completed explicit human review is required.');
  requireWriteContext({store,validators,eventId,occurredAt,reason,idempotencyKey});
  const stored=store.getRecord(recordId);
  need(stored,'RECORD_NOT_FOUND','V2 Record not found.');
  const previous=stored.record;
  need(previous.subject?.subjectId===dossier.claim_id,'SUBJECT_MISMATCH','Dossier subject does not match the stored Record.');
  need(previous.provenance.sourceRefs?.some(r=>r.refType==='CLAIM_DOSSIER'&&r.refId===dossier.claim_id&&r.digest===dossier.dossier_digest),'DOSSIER_REFERENCE_MISMATCH','Stored Record does not reference this exact dossier digest.');
  need(previous.reviewStatus==='PENDING'||previous.reviewStatus==='NOT_SUBMITTED','REVIEW_ALREADY_RECORDED','Record already has a review state.');
  need(previous.authorityStatus==='NONE','AUTHORITY_PREEXISTS','Review cannot rewrite existing authority.');
  const next=structuredClone(previous);
  const reviewRef=ref('REVIEW',gate.gate_id,{version:gate.gate_version,digest:gate.gate_digest});
  next.reviewStatus='REVIEWED';
  next.review={
    gateRef:gate.gate_digest,
    reviewer:gate.review.reviewer,
    reviewedAt:gate.review.reviewed_at,
    outcome:gate.review.outcome,
    explicitHumanSignal:gate.review.explicit_human_signal,
    rationale:gate.review.rationale,
    unresolvedQuestions:[...gate.review.unresolved_questions]
  };
  next.references.reviews=[...next.references.reviews,reviewRef];
  next.audit.version=stored.version+1;
  next.audit.updatedAt=occurredAt;
  const event=createLucidityV2Event({
    eventId,eventType:'REVIEW_RECORDED',recordId,subject:next.subject,
    actor:{actorId:gate.review.reviewer,actorType:'HUMAN'},occurredAt,reason,
    previousRecord:previous,nextRecord:next,eventSequence:store.listEvents(recordId).length+1,
    causationId,correlationId,references:[reviewRef]
  });
  validateWith(validators,next,event);
  const result=store.appendEvent(next,event,{idempotencyKey,expectedVersion:stored.version,expectedDigest:stored.stateDigest});
  return Object.freeze({record:next,event,result});
}

/** Append a separate authority decision. A review gate alone can never invoke this operation. */
export function recordLucidityV2AuthorityDecision(recordId,decision,{
  store,validators,eventId,occurredAt,reason,idempotencyKey,causationId=null,correlationId=null
}={}){
  requireWriteContext({store,validators,eventId,occurredAt,reason,idempotencyKey});
  need(decision?.explicitHumanDecision===true,'EXPLICIT_HUMAN_DECISION_REQUIRED','Explicit human decision is required.');
  need(decision.decidedBy==='TW','TW_AUTHORITY_REQUIRED','Authority decision must be made by TW.');
  need(typeof decision.decisionId==='string'&&decision.decisionId.length>0,'DECISION_ID_REQUIRED','decisionId is required.');
  need(typeof decision.decidedAt==='string'&&decision.decidedAt.length>0,'DECISION_TIME_REQUIRED','decidedAt is required.');
  need(typeof decision.scope==='string'&&decision.scope.trim().length>0,'DECISION_SCOPE_REQUIRED','Decision scope is required by Record V2.');
  need(typeof decision.canonRef==='string'&&decision.canonRef.trim().length>0,'CANON_REF_REQUIRED','canonRef is required.');
  need(['APPROVE','REJECT'].includes(decision.outcome),'CANON_OUTCOME_INVALID','Canon outcome must be APPROVE or REJECT.');
  const stored=store.getRecord(recordId);
  need(stored,'RECORD_NOT_FOUND','V2 Record not found.');
  const previous=stored.record;
  need(previous.reviewStatus==='REVIEWED'&&previous.review,'REVIEW_REQUIRED','Authority decision requires a recorded human review.');
  need(previous.authorityStatus==='NONE','AUTHORITY_ALREADY_DECIDED','Authority status is already assigned.');
  const approved=decision.outcome==='APPROVE';
  const next=structuredClone(previous);
  const canonRef=ref('CANON',decision.canonRef);
  next.authorityStatus=approved?'HNK_APPROVED':'HNK_REJECTED';
  next.authorityDecision={
    decisionRef:decision.decisionId,decidedBy:'TW',decidedAt:decision.decidedAt,
    outcome:approved?'APPROVED':'REJECTED',scope:decision.scope,canonRef:decision.canonRef
  };
  next.references.canon=[...next.references.canon,canonRef];
  next.audit.version=stored.version+1;
  next.audit.updatedAt=occurredAt;
  const event=createLucidityV2Event({
    eventId,eventType:'AUTHORITY_DECIDED',recordId,subject:next.subject,
    actor:{actorId:'TW',actorType:'HUMAN'},occurredAt,reason,
    previousRecord:previous,nextRecord:next,eventSequence:store.listEvents(recordId).length+1,
    causationId,correlationId,references:[canonRef]
  });
  validateWith(validators,next,event);
  const result=store.appendEvent(next,event,{idempotencyKey,expectedVersion:stored.version,expectedDigest:stored.stateDigest});
  return Object.freeze({record:next,event,result});
}

export function lucidityV2RecordDigest(record){return lucidityStateDigest(record);}
