# HNK Lucidity Contract V1

Status: IMPLEMENTED_CANDIDATE  
Authority source: docs/governance/HNK_CONSTITUICAO_LUCIDEZ_V1.md

## Purpose

Turn the Constitution of Lucidity into a machine-readable boundary contract without pretending to automate Love, spiritual discernment, truth, or TW's canonical authority.

The contract makes provenance and epistemic state observable. It does **not** decide metaphysical truth.

## Invariants

1. Every record has identity, statement, provenance and audit version.
2. Kind and status are explicit; DATA is not automatically CANON.
3. Belief, doubt and proof scope coexist in the record.
4. Evidence references do not erase alternative hypotheses.
5. UNRESOLVED is a valid state.
6. HNK_APPROVED is explicit rather than inferred.
7. SUPERSEDED preserves history instead of silently overwriting it.
8. Challenge metadata permits contestation without granting canonical authority.
9. Authority metadata is separate from epistemic evidence.
10. The schema cannot declare that an assertion is loving, divine, spiritually true, scientifically true, or canonically approved without the corresponding human/governance process.

## State discipline

PROPOSED ≠ IMPLEMENTED ≠ TESTED ≠ VERIFIED ≠ RELEASED.

This package is a contract layer. Runtime enforcement and UI are separate milestones.

## Human review and canon decision

The optional `review` object preserves the human review reference, reviewer,
recorded review time, bounded outcome, explicit human signal and rationale.
A review does not itself change epistemic status or grant canon authority.

The separate `canonDecision` object records an explicit decision reference,
canon reference, TW authority, decision time and `APPROVED` outcome. A record
with `status=HNK_APPROVED` must include this decision. The runtime never creates
these values automatically. Existing records must not be backfilled with
invented reviewers, timestamps or references.

The JSON Schema remains normative; runtime validation mirrors its review and
canon-decision constraints. These additions are optional for records not marked
`HNK_APPROVED`.


## Lucidity V2 V0.3 — formal contract validation

The Record/Event V0.3 schemas are normatively approved under DEC-2026-12-22-011.
They are validated independently from the legacy V1 runtime and schemas.

Install the pinned validator versions from the repository root:

```sh
npm install --no-save --no-package-lock ajv@8.17.1 ajv-formats@3.0.1
pnpm --filter @hnk/lucidity-contract test:v2-contract
```

The V2 test suite validates both schema documents against the Draft 2020-12 meta-schema,
registers the Record schema by its declared `$id` for Event reference resolution,
and checks positive and negative JSON fixtures under `fixtures/v0.3/`.
The legacy V1 runtime tests remain a separate suite and are reported independently;
V2 schema validation does not implement or claim V2 runtime support.

GitHub Actions runs the same command with pinned validator versions. A passing test
run is evidence for schema structure and the covered fixtures only; it does not prove
runtime, consumer, migration, replay, global uniqueness, or rollout conformance.


## Lucidity V2 — core API (Stage 2)

The V2 API is additive. Existing V1 exports and runtime behavior remain unchanged.
The public TypeScript declarations are published at `src/index.d.mts`; the
V2 types are closed unions derived from the approved Record/Event V0.3 contract.

The runtime helper accepts an explicitly configured Ajv Draft 2020-12 instance
and the exact approved schema objects. It does not bundle or silently select a
validator dependency:

```js
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { readFileSync } from 'node:fs';
import { createLucidityV2Validators } from '@hnk/lucidity-contract';

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

const recordSchema = JSON.parse(readFileSync('./lucidity-record-v2.schema.v0.3-draft.json', 'utf8'));
const eventSchema = JSON.parse(readFileSync('./lucidity-event-v2.schema.v0.3-draft.json', 'utf8'));

const lucidityV2 = createLucidityV2Validators({ ajv, recordSchema, eventSchema });
const result = lucidityV2.validateRecord(record);
if (!result.valid) {
  // result.errors contains structured JSON Schema validation errors.
}
```

Available operations:
- `validateRecord(value)` and `validateEvent(value)` validate parsed values.
- `parseRecord(valueOrJsonText)` and `parseEvent(valueOrJsonText)` parse JSON text when given a string, then validate.
- Successful results return the original parsed value; inputs are not normalized,
  cloned, completed, promoted or mutated.
- Malformed JSON and schema failures return structured errors.

The schema objects supplied to the factory must carry the exact V0.3 identifiers.
The caller is responsible for configuring Ajv for Draft 2020-12 and registering
format support. Validation does not enforce global ID uniqueness, event-store
continuity, replay, migration or consumer conformance.

Run the Stage 2 checks from the repository root after installing the pinned,
temporary validation tools used by CI:

```sh
npm install --no-save --no-package-lock ajv@8.17.1 ajv-formats@3.0.1 typescript@5.8.3
node --test packages/lucidity-contract/src/v2-schema.test.mjs
node --test packages/lucidity-contract/src/v2-core.test.mjs
./node_modules/.bin/tsc --noEmit --strict --skipLibCheck --target ES2022 --module NodeNext --moduleResolution NodeNext packages/lucidity-contract/src/v2-types.test.mts
```


## Lucidity V2 — Registry e Event Store (Stage 3)

The Stage 3 reference store is local SQLite through Node.js \`node:sqlite\`.
The supported runtime for this module is Node.js \`>=22.21.0 <23\`. The Node
22.21 SQLite API is classified as **Stability 1.1 — Active development**;
this is an explicit compatibility risk, and the CI pins Node 22.21.0.

The store is file-backed and local. It does not require a database server or
external account. The SQLite file is operational data, not a Git-tracked live
database. Do not synchronize an open database using Git or generic cloud-file
sync. Use SQLite-consistent backup procedures.

The Stage 3 module provides:
- transactional identity registry for Record/Event IDs within one database;
- atomic Record + creation Event writes and atomic Event + next Record writes;
- append-only event table protected by SQLite update/delete triggers;
- expected-version and expected-digest concurrency checks;
- required idempotency keys, with conflicts for key reuse with different payloads;
- JCS/RFC 8785 canonicalization and SHA-256 Record state digests;
- deterministic JSON Pointer changeSet application and event replay;
- verifiable checkpoints that never replace or delete the event log.

Example construction (after configuring Ajv 2020-12 and loading the exact
approved V0.3 schemas):

\`\`\`js
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { readFileSync } from 'node:fs';
import { LuciditySqliteStore } from '@hnk/lucidity-contract/v2-store';

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const recordSchema = JSON.parse(readFileSync('./lucidity-record-v2.schema.v0.3-draft.json', 'utf8'));
const eventSchema = JSON.parse(readFileSync('./lucidity-event-v2.schema.v0.3-draft.json', 'utf8'));
ajv.addSchema(recordSchema);
const validateRecord = ajv.getSchema(recordSchema.$id);
const validateEvent = ajv.compile(eventSchema);

const store = new LuciditySqliteStore({
  path: './data/lucidity-v2.sqlite',
  validateRecord,
  validateEvent
});
\`\`\`

The API expects callers to supply fully formed and schema-valid Record/Event
objects. It does not generate human authority decisions, provenance, reasons,
timestamps, or semantic field defaults. \`createRecord\` and \`appendEvent\`
require an explicit idempotency key. \`appendEvent\` additionally requires the
expected current Record version and digest.

The current implementation is an initial Stage 3 increment. Production
readiness is not claimed until transaction rollback, multi-connection
concurrency, replay corruption detection, checkpoint verification, and CI
have all been exercised and reported. The API remains separate from V1 and
does not integrate Bridge, Telemetry, public APIs, UI, consumers, or migration.


### Checkpoint replay and consistent backup

\`replayFromCheckpoint(recordId, eventSequence)\` verifies the stored checkpoint
against its canonical Record digest and the Event at that sequence, then replays
only later Events. If the checkpoint is missing or invalid, it falls back to a
full replay from the beginning of the Event log. A checkpoint is a recovery
optimization, not a replacement for the append-only log. Use \`replay(recordId)\`
for a full-history integrity pass; checkpoint-based replay trusts the validated
checkpoint as its starting state and does not re-audit earlier Events on each run.

\`backupTo(destination)\` uses Node's SQLite online backup API, producing a
consistent database copy while the source connection is open. Restore validation
should open the backup as a new store and verify Records by replay before using
it as the active local database. Do not copy an open SQLite file and its WAL/SHM
files manually, and do not commit operational database files to Git.


## Lucidity V2 — controlled public projection and read API (Stage 4B.1)

The public projection is a separate, read-only artifact. It is not a Record,
Event, canon decision, source of truth, or write interface. The SQLite Store
remains operational; public export reads a completed SQLite online backup in
read-only mode and never opens the operational Store for writing.

Two independent schemas are provided:

- `lucidity-publication-manifest-v0.1.schema.json`: human publication decisions,
  exact Record IDs, expected Record digests, field allowlists and explicit revocations.
- `lucidity-public-projection-v0.1.schema.json`: the derived, versioned public
  projection and its source/manifest/output integrity metadata.

The example manifest is intentionally empty. No Record is published by default.
For each publication, an authorized human must add the exact `recordId`, current
`sha256:` Record digest, selected public fields, decision reference, approver,
date, scope and rationale. The allowlist is deliberately narrow; fields such as
provenance, references, subject identifiers, authority rationale and private
notes are not part of the public field vocabulary. A field's presence in the
Record never grants publication permission. The human decision must also verify
privacy, consent, source rights and the disclosure scope.

Revocation is recorded in the manifest's `revocations` array and the active
entry must be removed. Git history preserves prior manifest decisions; a
revoked Record is never exported. A canonical approval or review status does
not grant publication permission.

### Offline export

Install the pinned validation tools used by CI, then run from the repository root:

```sh
npm install --no-save --no-package-lock ajv@8.17.1 ajv-formats@3.0.1 typescript@5.8.3
node packages/lucidity-contract/src/v2-publication.mjs \\
  --backup ./data/lucidity-v2-backup.sqlite \\
  --manifest ./packages/lucidity-contract/publication-manifest.v0.1.example.json \\
  --source-commit <40-64-character-git-commit> \\
  --output ./public/lucidity-projection.json
```

The backup must be a completed online backup or closed consistent copy. A
SQLite WAL sidecar is included in the snapshot digest when present; the exporter
opens the database with SQLite `readOnly: true`, checks
SQLite integrity, validates each allowlisted Record and its complete Event replay,
checks the manifest's expected Record digest, and emits only selected fields.
It rejects missing Records, duplicate IDs/fields, unknown fields, revocation
conflicts, invalid source commit, schema failures and replay/digest mismatches.
The projection source snapshot digest is computed from the canonical, sorted set
of explicitly selected Records and their complete Event histories (not from raw
SQLite file bytes); this keeps it deterministic across SQLite WAL checkpointing.
The output is stable for identical selected source data, manifest, source commit
and exporter version. The CLI refuses to overwrite an existing output file.

### Read API

Import the browser-safe Read API from `@hnk/lucidity-contract/v2-publication`.
It exposes asynchronous `createLucidityReadApi` and
`verifyLucidityPublicProjection`, using Web Crypto SHA-256 and no Node or SQLite
imports. The separate Node-only exporter is available from
`@hnk/lucidity-contract/v2-publication-exporter` (or the offline CLI). The Read API
validates the projection schema and digest before serving lookups, deterministic
filtering and bounded pagination. It exposes no write, review or authority methods.

### Validation

Run `node --test packages/lucidity-contract/src/v2-publication.test.mjs`.
The dedicated CI gate covers explicit allowlists, empty publication, decision
requirements, duplicate/unknown fields, revocation, digest mismatch, missing
Records, invalid source provenance, Event replay tampering, read-only behavior,
projection integrity and API filtering/pagination. This stage does not alter
Record/Event V0.3, SQLite Store, V1, UI, HTTP endpoints or consumers.
