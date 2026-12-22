import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { createClaimDossier } from '@hnk/claim-dossier';
import { createEvidenceReviewGate, applyHumanEvidenceReview } from '@hnk/evidence-review-gate';
import { addSynthesisRegistry, createEvidenceSynthesis, evidenceSynthesisReport } from '@hnk/evidence-synthesis';
import { sha256Canonical } from '@hnk/experiment-attestation';
import { replicationRegistryProjection, validateReplicationRegistry } from '@hnk/replication-registry';
import { createLucidityV2Validators } from '@hnk/lucidity-contract';
import { LuciditySqliteStore } from '@hnk/lucidity-contract/v2-store';
import {
  createLucidityV2CommandIds,
  createLucidityV2FromClaimDossier,
  recordLucidityV2HumanReview,
  recordLucidityV2AuthorityDecision
} from '../src/v2.mjs';

function metricSignature() {
  const base = { metric_id:'M-LUCIDITY',metric_type:'SCALE',label:'Lucidity score',unit:'points',evidence_source:'SELF_REPORT',timepoint:'POST',evaluation_criterion:'Descriptive direction only.' };
  return {...base,signature_digest:sha256Canonical(base)};
}
function registry(key) {
  const signature=metricSignature();
  const runs=[1,2].map(n=>({run_id:key+'-R'+n,experiment_id:key+'-E'+n,ledger_digest:sha256Canonical({key,n}),added_at:'2026-09-22T12:00:00Z',metric_signature_digest:signature.signature_digest,control:{n:1,aggregate:3},experiment:{n:1,aggregate:7},direction:'HIGHER',eligible:true,insufficiency_reasons:[]}));
  const value={registry_id:'HNK_REPLICATION_REGISTRY_V1',registry_version:'1.0.0',authority:'HNK_AUTHORED_REPLICATION_REGISTRY',replication_key:key,title:'Registry '+key,question:'Does '+key+' show the same descriptive direction?',metric_signature:signature,created_at:'2026-09-22T11:00:00Z',runs,registry_digest:'',persistence:'USER_CONTROLLED_FILE_ONLY',server_persistence:false,browser_persistence:false,automatic_truth_inference:false,causal_claim_permitted:false,metaphysical_proof_permitted:false,claim_boundary:'REPLICATION_REGISTRY_DESCRIBES_REPEATABILITY_NOT_TRUTH_CAUSALITY_OR_METAPHYSICAL_PROOF'};
  value.registry_digest=sha256Canonical(replicationRegistryProjection(value));
  assert.equal(validateReplicationRegistry(value).ok,true);
  return value;
}
function synthesis() {
  let value=createEvidenceSynthesis({synthesis_key:'LUCIDITY-V2-INTEGRATION',title:'Lucidity V2 integration fixture',created_at:'2026-09-22T13:00:00Z',seed_source_id:'SRC-A',seed_added_at:'2026-09-22T13:01:00Z',seed_registry:registry('A')});
  value=addSynthesisRegistry(value,{source_id:'SRC-B',added_at:'2026-09-22T13:02:00Z',registry:registry('B')});
  return value;
}
function dossier() {
  const source=synthesis(),group=evidenceSynthesisReport(source).groups[0];
  return createClaimDossier({
    claim_id:'CLAIM-V2-001',
    statement:'The linked records show a descriptively higher score under the experimental condition.',
    scope:'DESCRIPTIVE',authored_by:'HUMAN-AUTHOR',created_at:'2026-09-22T14:00:00Z',
    synthesis:source,
    evidence_links:[{link_id:'LINK-V2-001',metric_signature_digest:group.metric_signature_digest,relation:'CONSISTENT_WITH',rationale:'Two eligible registries converge descriptively in the HIGHER direction.'}],
    gaps:['Small number of registries.'],conflicts:[],notes:['No causal or metaphysical claim is made.']
  });
}
function setupStore() {
  const recordSchema=JSON.parse(readFileSync('packages/lucidity-contract/lucidity-record-v2.schema.v0.3-draft.json','utf8'));
  const eventSchema=JSON.parse(readFileSync('packages/lucidity-contract/lucidity-event-v2.schema.v0.3-draft.json','utf8'));
  const ajv=new Ajv2020({allErrors:true,strict:false});
  addFormats(ajv);
  const validators=createLucidityV2Validators({ajv,recordSchema,eventSchema});
  const store=new LuciditySqliteStore({path:':memory:',validateRecord:validators.validateRecord,validateEvent:validators.validateEvent});
  return {store,validators};
}

test('real Claim Dossier -> Record V2 -> review Event -> explicit TW authority -> Store replay',()=>{
  const {store,validators}=setupStore();
  try {
    const source=dossier();
    const pending=createEvidenceReviewGate(source,{opened_at:'2026-09-22T14:05:00Z'});
    const ids=createLucidityV2CommandIds('claim-dossier-test');
    const created=createLucidityV2FromClaimDossier(source,pending,{
      store,validators,recordId:ids.recordId,eventId:ids.eventId,
      occurredAt:'2026-09-22T14:06:00Z',reason:'Register validated Claim Dossier in Lucidity V2.',
      idempotencyKey:'create-claim-v2-001'
    });
    assert.equal(created.record.recordId,ids.recordId);
    assert.notEqual(created.record.recordId,source.claim_id);
    assert.equal(created.record.subject.subjectId,source.claim_id);
    assert.equal(created.record.kind,'UNRESOLVED');
    assert.equal(created.record.epistemic.epistemicStatus,'NOT_ASSESSED');
    assert.equal(created.record.authorityStatus,'NONE');
    assert.equal(created.record.reviewStatus,'PENDING');
    assert.equal(created.event.eventType,'RECORD_CREATED');

    const retry=createLucidityV2FromClaimDossier(source,pending,{
      store,validators,recordId:ids.recordId,eventId:ids.eventId,
      occurredAt:'2026-09-22T14:06:00Z',reason:'Register validated Claim Dossier in Lucidity V2.',
      idempotencyKey:'create-claim-v2-001'
    });
    assert.equal(retry.result.replayed,true);

    const reviewedGate=applyHumanEvidenceReview(pending,source,{
      outcome:'ACCEPT_AS_DESCRIPTIVE_SUMMARY',reviewer:'TW',
      reviewed_at:'2026-09-22T14:10:00Z',explicit_human_signal:'APPROVED_FOR_DESCRIPTIVE_REVIEW',
      rationale:'The wording remains inside the descriptive evidence scope.',
      unresolved_questions:['Replication breadth remains limited.']
    });
    const reviewed=recordLucidityV2HumanReview(ids.recordId,source,reviewedGate,{
      store,validators,eventId:createLucidityV2CommandIds('review').eventId,
      occurredAt:'2026-09-22T14:11:00Z',reason:'Record explicit human evidence review.',
      idempotencyKey:'review-claim-v2-001'
    });
    assert.equal(reviewed.record.reviewStatus,'REVIEWED');
    assert.equal(reviewed.record.review.outcome,'ACCEPT_AS_DESCRIPTIVE_SUMMARY');
    assert.equal(reviewed.record.authorityStatus,'NONE');
    assert.equal(reviewed.record.references.canon.length,0);
    assert.equal(reviewed.event.eventType,'REVIEW_RECORDED');
    assert.equal(reviewed.event.actor.actorType,'HUMAN');

    const beforeInvalid=store.getRecord(ids.recordId);
    assert.throws(()=>recordLucidityV2AuthorityDecision(ids.recordId,{
      explicitHumanDecision:true,decidedBy:'SYSTEM',decisionId:'DEC-TEST',decidedAt:'2026-09-22T14:12:00Z',
      scope:'DESCRIPTIVE',canonRef:'canon:test',outcome:'APPROVE'
    },{
      store,validators,eventId:createLucidityV2CommandIds('bad-authority').eventId,
      occurredAt:'2026-09-22T14:12:00Z',reason:'Invalid actor must be rejected.',idempotencyKey:'bad-authority'
    }),/TW/);
    assert.equal(store.getRecord(ids.recordId).stateDigest,beforeInvalid.stateDigest);

    const authority=recordLucidityV2AuthorityDecision(ids.recordId,{
      explicitHumanDecision:true,decidedBy:'TW',decisionId:'DEC-TW-001',decidedAt:'2026-09-22T14:13:00Z',
      scope:'DESCRIPTIVE',canonRef:'canon://claim-v2-001',outcome:'APPROVE'
    },{
      store,validators,eventId:createLucidityV2CommandIds('authority').eventId,
      occurredAt:'2026-09-22T14:13:00Z',reason:'Separate explicit TW authority decision.',
      idempotencyKey:'authority-claim-v2-001'
    });
    assert.equal(authority.record.authorityStatus,'HNK_APPROVED');
    assert.equal(authority.record.authorityDecision.decidedBy,'TW');
    assert.equal(authority.event.eventType,'AUTHORITY_DECIDED');
    assert.equal(authority.event.actor.actorType,'HUMAN');

    const replay=store.replay(ids.recordId);
    assert.deepEqual(replay.record,authority.record);
    assert.equal(replay.eventSequence,3);
    assert.deepEqual(store.listEvents(ids.recordId).map(event=>event.eventType),['RECORD_CREATED','REVIEW_RECORDED','AUTHORITY_DECIDED']);
  } finally { store.close(); }
});

test('review outcome REQUEST_MORE_EVIDENCE is preserved and never promotes authority',()=>{
  const {store,validators}=setupStore();
  try {
    const source=dossier(),pending=createEvidenceReviewGate(source,{opened_at:'2026-09-22T15:00:00Z'});
    const ids=createLucidityV2CommandIds('claim-dossier-review');
    const created=createLucidityV2FromClaimDossier(source,pending,{
      store,validators,recordId:ids.recordId,eventId:ids.eventId,
      occurredAt:'2026-09-22T15:01:00Z',reason:'Create pending V2 record.',idempotencyKey:'create-review-001'
    });
    const reviewedGate=applyHumanEvidenceReview(pending,source,{
      outcome:'REQUEST_MORE_EVIDENCE',reviewer:'HUMAN-REVIEWER',reviewed_at:'2026-09-22T15:02:00Z',
      explicit_human_signal:'REQUEST_MORE_EVIDENCE',rationale:'Additional evidence is required.',
      unresolved_questions:['Need another independent registry.']
    });
    const result=recordLucidityV2HumanReview(ids.recordId,source,reviewedGate,{
      store,validators,eventId:createLucidityV2CommandIds('review-more').eventId,
      occurredAt:'2026-09-22T15:03:00Z',reason:'Record review requesting additional evidence.',
      idempotencyKey:'review-more-001'
    });
    assert.equal(result.record.review.outcome,'REQUEST_MORE_EVIDENCE');
    assert.equal(result.record.authorityStatus,'NONE');
    assert.equal(result.record.references.canon.length,0);
    assert.equal(store.replay(ids.recordId).record.recordId,created.record.recordId);
  } finally { store.close(); }
});
