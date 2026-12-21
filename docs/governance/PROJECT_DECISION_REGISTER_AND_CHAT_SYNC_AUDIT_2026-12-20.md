# CODEX-HNK — Project Decision Register and Chat Synchronization Audit

**Record date:** 2026-12-20  
**Repository:** `bibliahnkmav/codex-hnk-project`  
**Audited base:** `main` at `1f87d87023daf4ad7388ff8b02e2f691f925c3f0`  
**Record status:** AUDIT RECORD / OWNER-DIRECTED SYNCHRONIZATION POLICY  
**Authority:** Project owner  
**Important:** This record distinguishes confirmed decisions, proposals, implementation facts, and unresolved questions. It does not promote drafts or technical findings into owner-approved decisions.

> **Scope correction — current rule:** This register contains historical HNK-MAV references that must be read together with the later owner decision `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`. The former exclusion of consultation and modular use is superseded. Current rule: the Bible HNK-MAV repository remains independent and read-only to CODEX; selective modular reference/use is permitted under provenance, editorial status, explicit approval, rights and traceability gates. No authority transfers and no automatic mirroring or canon promotion occur. Bible editorial work and source-repository writes remain outside CODEX scope.

## 1. Binding synchronization policy

The project owner has directed that **all material CODEX-HNK decisions and project conclusions must be recorded in the official repository; none may remain exclusively in ChatGPT conversations**.

This applies to:
- project purpose, scope, principles, architecture, authority boundaries and governance;
- owner decisions, approvals, rejected alternatives and explicit deferrals;
- product decisions, UX flows, requirements and non-goals;
- technical architecture decisions, contracts, schemas and security/privacy boundaries;
- domain and doctrinal decisions, source policies and editorial boundaries;
- milestones, implementation state, test evidence, failures, blockers and release decisions.

### Required record discipline

1. A chat discussion is an input and collaboration history, not the durable project record.
2. Every material item must be classified as one of:
   - **DECIDED / APPROVED** — explicitly approved by the project owner;
   - **PROPOSED / IN REVIEW** — a candidate that has not been approved;
   - **IMPLEMENTED** — present in code or repository content;
   - **TESTED** — supported by identified test evidence;
   - **RELEASED / OPERATIONAL** — only when the corresponding release or operational evidence exists;
   - **DEFERRED / REJECTED / UNRESOLVED** — retain the reason and decision authority.
3. Never infer approval from discussion, assistant recommendation, file presence, a commit, CI success, or PR merge.
4. Preserve provenance: date, decision owner, source conversation or issue/PR where available, affected files/contracts, alternatives, rationale, status and follow-up gates.
5. When a decision changes, append a superseding record or update the relevant decision log with history preserved. Do not silently overwrite the prior decision.
6. A material decision must be recorded in the relevant canonical document and indexed from a central decision register. The register is an index, not a replacement for domain-specific ADRs or editorial records.
7. No merge is authorized by this policy. Existing project approval convention remains in force: **AS** approves a stage/advancement; **MS** explicitly authorizes merge.

## 2. Confirmed owner decisions recovered from available project context

### 2.1 Official CODEX-HNK repository

- Operational repository: `bibliahnkmav/codex-hnk-project`.
- The former `tehknesolutions/codex-hnk` repository is not the operational write target.
- New CODEX-HNK changes are to be authored, reviewed, versioned and validated in the official repository above.

**Repository coverage:** already recorded in `docs/governance/CODEX_HNK_REPOSITORY_GOVERNANCE_V1.md`.

### 2.2 Ecosystem boundaries

- CODEX-HNK, HNK-KODE, HNK-VERSE, SIGILKODE and SimpleWay have distinct responsibilities and must not be collapsed into one another.
- CODEX-HNK is the HNK system's registry/governance/knowledge environment.
- HNK-KODE is an independent connected language/computational project; it does not replace CODEX-HNK.
- HNK-MAV retains independent editorial authority over its Christian Bible project.
- No project acquires another project's editorial or domain authority merely through integration.

**Repository coverage:** recorded in `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md`, `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md`, and `docs/governance/CODEX_HNK_REPOSITORY_GOVERNANCE_V1.md`; the specific biblical-source relationship is now explicit in the focused contract referenced in §10.

### 2.3 Constitution of Lucidity

The Constitution of Lucidity V1 remains a foundational HNK document. Its principles include Love, Truth, privacy distinct from deception, the epistemic triad BELIEVE/DOUBT/PROVE, evidence-bounded conclusions, unresolved uncertainty, provenance, correction without erasing history, and the distinction between authority, knowledge, experience, competence and evidence.

**Repository coverage:** recorded in `docs/governance/HNK_CONSTITUICAO_LUCIDEZ_V1.md`. The constitutional text is not amended by this audit.

### 2.4 HNK Practice direction

Recovered direction:
- HNK Practice is a native CODEX-HNK experience, not dependent on an external practice app.
- Portal HNK is the proposed primary entry.
- Flexible duration; no compulsory streaks, penalties or forced completion.
- Christian biblical study and Kardecist study remain distinct; comparison must be explicit.
- HNK-MAV's three biblical study models must remain distinct, with Teológico-Espiritual grounding the other two.
- Private reflection is excluded from generic progress storage and is not to be persisted until the separate Vault identity/encryption/recovery gates pass.
- The existing QuestRuntime should be reused; no second practice engine or fake numbered Day model should be introduced.
- IndexedDB is the approved direction for generic local progress; browser storage is not a durable backup, and offline capability must be tested rather than inferred.

**Repository coverage:** Product Brief and First Journey exist as **Draft for product review**. ADR-001 through ADR-004 are marked accepted in the repository. The specific approval status of the Product Brief and First Journey remains draft/review, not owner-approved merely by their presence.

### 2.5 Kardecist domain

- The Kardecist domain is separate from the Christian Bible and has its own source corpus and provenance.
- The Bible HNK-MAV is not an authority or repository for Kardecist material.
- No automatic doctrinal harmonization or transfer of content/authority is permitted.
- Six substantive doctrinal questions remain reserved for explicit owner decisions, as recorded in the doctrinal audit and owner decision docket.

**Repository coverage:** `docs/domains/espiritismo/` contains the charter, decision log, source policy, doctrinal map, bibliography, concept registries and audits. The domain charter remains proposed/pending human approval. The decision log records ESP-DEC-009 (incubation without automatic canon promotion) as an audit recommendation awaiting owner confirmation; do not silently upgrade it to a final owner decision.

## 3. Historical scope boundary — corrected by DEC-2026-12-21-007

The statements in this section preserve the owner's earlier 2026-12-21 scope instruction as historical evidence. They are **not the current rule in their original absolute form**.

The controlling correction is `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`: Bíblia HNK-MAV remains an independent project, its source repository must not be modified by CODEX-HNK, and CODEX may consult and selectively incorporate relevant material into its own modular structures when provenance, authorship, editorial status, explicit approval, rights and history are preserved. Automatic full mirroring, automatic canon promotion and transfer of editorial authority are not permitted.

The independence boundary remains binding: CODEX-HNK does not take over Bible editorial work, translation decisions, source maintenance or publication authority. The modular-use authorization does not make Bíblia HNK-MAV a CODEX domain or dependency and does not authorize writes to its repository.

The earlier absolute exclusion language below is retained only as a record of the superseded interpretation; it must not be used as an operational instruction.

## 4. Chat-derived work and findings requiring careful classification

### 4.1 Architecture, Capabilities and Gaps Matrix V1

A matrix was produced in project conversation as an assessment of:
- Constitution of Lucidity;
- epistemology contract;
- Lucidity Bridge;
- Quest Engine and Quest Library;
- Practice Contract;
- Vault;
- Evidence Ledger;
- HNK Practice;
- Portal;
- IndexedDB progress;
- export/import;
- offline readiness.

Its conclusion was that several foundations/contracts exist, while Portal, general catalog, generic persistence adapter, continuity, backup, privacy integration, offline proof and broad integration remain incomplete or require validation.

**Status:** the initial chat-derived assessment has now been revalidated against the repository source and published as `docs/audits/HNK_PRACTICE_ARCHITECTURE_CAPABILITIES_GAPS_MATRIX_V1_2026-12-20.md`. It remains a static audit, not a new owner-approved architecture decision or a test-execution report.

### 4.2 HNK Practice phase sequence

A phased work sequence was discussed:
1. audit contracts, Quest Engine, library, renderers, persistence and interface;
2. define the experience;
3. implement IndexedDB adapter;
4. integrate the portal/catalog/runtime;
5. execute and test a real first journey;
6. expand after validation.

**Status:** working plan from project conversation. Related requirements and technical decisions exist in repository documents, but this consolidated sequence was not identified as a central approved roadmap in the inspected tree.

### 4.3 E2E and lockfile execution history

Available project context records:
- workflow `.github/workflows/day001-web-e2e.yml` exists;
- run `50684448055` failed at setup-node because pnpm cache setup preceded Corepack bootstrap;
- PRs #54 and #55 appeared merged without an explicit **MS** in the conversation and without a merge action performed by the assistant;
- after PR #55, run `50685838564` failed because `pnpm install --frozen-lockfile` returned `ERR_PNPM_NO_LOCKFILE`;
- the main-branch `pnpm-lock.yaml` was found to be only a minimal stub, not a complete workspace lockfile;
- lockfile regeneration diagnostic run `50686195447` failed structural validation and produced no usable artifact;
- PR #56 also appeared merged without an explicit **MS** in the conversation and without a merge action performed by the assistant.

**Status:** execution history recovered from project context; workflow definitions are in the repository, but this consolidated operational incident record was not identified in the inspected documentation. These events must not be described as a successful E2E run or as merges performed by the assistant. E2E and remote Supabase validation remain unproven in the recovered context.

## 5. Repository inconsistencies and documentation quality findings

1. **ADR status wording — resolved in §12:** ADR-001 through ADR-004 were marked ACCEPTED by the owner, but their decision sections still said `Decision proposed`; ADR-001 also said “Before marking this ADR ACCEPTED” in its implementation gates. The headings and gate wording have been corrected without changing the accepted decisions or removing any implementation requirements.
2. **Product status:** Product Brief and First Journey explicitly say `Draft for product review`. Do not present them as formally approved product specifications.
3. **Kardecist incubation:** ESP-DEC-009 remains an audit recommendation awaiting owner confirmation, even though the domain charter itself states incubation/proposed. Keep these states visible until explicitly resolved.
4. **HNK-MAV source authority:** the initial audit identified a missing explicit statement of the official-HNK-biblical-source / HNK-KODE-derived-translation relationship. This CODEX-HNK documentation gap is resolved by the focused contract and updates recorded in §10; separate repository-side integration remains pending.
5. **Chat synchronization:** `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` already says material decisions must not remain only in chat. The existing `PROJECT_CHAT_SYNC_GATE_2026-09-29.md` is a dated checkpoint, not a complete ongoing register/process for the December 2026 project decisions.

## 6. Audit coverage and limitations

This audit used:
- project conversation context and retrievable prior-project summaries available in this session;
- the official repository's current `main` tree and relevant source documents;
- direct inspection of governance, architecture, ADR, product, HNK-MAV integration and Kardecist-domain records.

It does **not** claim to have enumerated or read every historical ChatGPT conversation transcript. The current interface did not provide a complete export/list of all project chats for exhaustive transcript-by-transcript comparison. Accordingly, this is a verified audit of the recoverable project context and inspected repository sources, not a certification that no other historical chat-only decision exists.

No source file in the independent HNK-MAV or HNK-KODE repositories was changed by this audit.

## 7. Required follow-up records

1. [PARTIALLY COMPLETED] Reconcile the CODEX-HNK `HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` and `HNK_SYSTEM_HIERARCHY_V1.md` with §3. The HNK-MAV and HNK-KODE repository-side contracts remain separate follow-up work.
2. [COMPLETED AS STATIC AUDIT] Publish the Architecture, Capabilities and Gaps Matrix V1 after revalidating findings against current source. Runtime/build/browser/security/offline execution validation remains pending.
3. Publish a CODEX-HNK project roadmap/status record that separates approved direction, proposals, implementation, test evidence and unresolved gates.
4. Add the E2E/lockfile incident history and merge-governance anomalies to the execution ledger with run/PR links and exact status.
5. [COMPLETED] Correct ADR wording inconsistencies without altering approved technical decisions or implementation gates.
6. Establish a central decision index linking ADRs, domain decision logs, product decisions and editorial source decisions.
7. Continue historical-chat reconciliation if a complete project chat export becomes available; do not infer missing decisions from summaries.

## 8. Audit conclusion

The repository already contains substantial governance and technical documentation, and several important decisions are correctly recorded. However, the repository is **not yet a complete, reliable mirror of all material decisions recoverable from project conversations**.

The clearest confirmed chat-only decision identified in the initial pass was the explicit HNK-MAV → official HNK biblical source → HNK-KODE derived translation relationship; this CODEX-HNK documentation gap has since been addressed in §10. The synchronization policy and direct-publication workflow are now recorded in §1 and §9. Ongoing compliance requires each future material decision to be registered with its correct approval, implementation and evidence status.

## 9. Repository write and integration workflow — owner decision, 2026-12-20

The project owner has directed that the default workflow should avoid pull requests and publish authorized project changes directly to the official repository.

### Default procedure

1. Work against the official repository `bibliahnkmav/codex-hnk-project`.
2. For an explicitly authorized change, inspect the current `main` state and relevant files before editing.
3. Commit the scoped change directly to `main`, with a descriptive commit message and provenance/status in the affected document.
4. Verify the resulting commit and read back the changed file from `main`.
5. Report the exact files, commit SHA, validation performed, and any remaining limitations.
6. Keep changes minimal and scoped. Do not bundle unrelated decisions or implementation work into one commit.

### Approval boundaries

- **AS** continues to mean that the current stage is approved and work may advance. It is not a blanket approval for unrelated or irreversible changes.
- When the owner explicitly requests direct publication to the repository, that instruction authorizes the direct-commit path for the scoped work; a pull request is not required by default.
- **MS** remains the explicit merge instruction if a pull request is exceptionally necessary or requested. It is not required for a direct commit to `main` that the owner has expressly authorized.
- If branch protection or repository policy prevents a direct commit, stop and report the blocker rather than silently opening a pull request or merging one.
- No automated or implicit merge is to be treated as owner approval. Verify and report repository state after every write.

This workflow preference changes the default publication method; it does not change project authority boundaries, source ownership, review requirements, or the distinction between proposed, approved, implemented and tested content.



## 10. Follow-up execution — HNK-MAV source authority alignment

**Execution date:** 2026-12-20  
**Status:** CODEX-HNK DOCUMENTATION PUBLISHED / CROSS-REPOSITORY FOLLOW-UP PENDING

The owner-approved relationship in §3 has been incorporated into the CODEX-HNK canonical architecture documentation.

Files published directly to `main`:
- `docs/architecture/HNK_BIBLICAL_SOURCE_AND_TRANSLATION_BOUNDARY_V1.md` — focused source/translation boundary contract;
- `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` — clarified CODEX-HNK integration authority and added the biblical source relationship;
- `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` — added the official biblical source and derived translation boundary;
- this register — updated the initial audit finding and follow-up status.

The changes preserve HNK-MAV's independent editorial authority, define HNK-KODE as a derived translation from the exact approved source version, require unit-level provenance, and keep reproduction/distribution rights separate from authority.

**Validation performed:** all four files were read from the repository after publication. This is a documentation consistency check only; no HNK-MAV or HNK-KODE repository contract was changed, and no translation implementation or rights clearance is claimed.


## 11. Follow-up execution — HNK Practice architecture matrix

**Execution date:** 2026-12-20  
**Status:** STATIC SOURCE AUDIT PUBLISHED / EXECUTION VALIDATION PENDING

Published `docs/audits/HNK_PRACTICE_ARCHITECTURE_CAPABILITIES_GAPS_MATRIX_V1_2026-12-20.md` after inspecting the current repository tree, the existing technical feasibility/runtime audits, ADR-001 through ADR-004, Quest Runtime and snapshot-store source, Quest Library, Practice Contract, Vault IndexedDB/web adapters, Lucidity contract/bridge, Evidence Ledger, the `/practice` route, and the Day 001 offline E2E source.

The matrix confirms that the prior high-level gap assessment was directionally correct, with important precision:
- IndexedDB exists for Vault device/key/queue/media purposes, but the generic HNK Practice progress adapter remains unimplemented/not identified; the web QuestSnapshotStore still uses localStorage.
- Vault crypto and recovery-envelope primitives exist, but the web adapters report recovery not configured and the text adapter requires a userId.
- Quest Runtime has a Day-independent foundation and source tests, but the /practice route remains a non-executable presentation/catalog shell.
- The offline E2E file is Day 001-specific and does not prove HNK Practice offline readiness.
- Product Brief and First Journey remain Draft for product review.

**Validation performed:** static source/document inspection and file-path/tree verification. No package scripts, browser E2E, accessibility, privacy/security, offline or Supabase remote tests were executed in this audit. No PASS status is claimed.



## 12. Follow-up execution — ADR wording reconciliation

**Execution date:** 2026-12-20  
**Status:** DOCUMENTATION WORDING CORRECTED / ACCEPTED DECISIONS PRESERVED

The following files were updated directly on `main`:
- `docs/architecture/decisions/ADR-001-local-first-practice-progress.md`
- `docs/architecture/decisions/ADR-002-private-reflection-and-vault-boundary.md`
- `docs/architecture/decisions/ADR-003-portal-and-quest-runtime-integration.md`
- `docs/architecture/decisions/ADR-004-technical-evidence-and-hnk-ontology.md`
- `docs/architecture/decisions/README.md`

Corrections:
1. Replaced the misleading `Decision proposed` heading with `Decision` in all four owner-accepted ADRs.
2. Reworded ADR-001's gate so it no longer implies that an already accepted ADR is awaiting approval. All listed implementation tests and gates remain mandatory.
3. Clarified in ADR-002 that the accepted security boundary is binding while the Product Brief/First Journey require a separate product-documentation revision; their Draft for product review status is unchanged.
4. Clarified in the ADR index that ACCEPTED is an owner-decision status, not evidence of implementation, test, release or operational readiness.

No technical decision, scope, rejected alternative, acceptance criterion or implementation gate was removed or weakened. No source code or product content was changed.

The central register's historical findings and follow-up status were updated to reflect this completed documentation correction.


## 13. HNK Practice catalog/admission design — proposal accepted

**Date:** 2026-12-20  
**Status:** ACCEPTED BY OWNER VIA AS; implementation and validation tracked in §14.

The design was first published as a proposal. The owner subsequently approved it via AS, resolving all five open design decisions. The earlier proposal-only wording is historical and is superseded by §14; it must not be read as the current status. The accepted contract is `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`.

## 14. Owner approval and catalog implementation — 2026-12-20

**Owner disposition:** AS — approved the complete V1 catalog/admission design and authorized advancement to implementation. The approval resolves all five owner decisions in §13:

1. A separate `@hnk/practice-catalog` package is the approved boundary; Day-oriented `@hnk/quest-library` contracts remain unchanged.
2. LISTED / PREVIEWABLE / EXECUTABLE is the accepted fail-closed admission model.
3. Every biblical entry must reference all three distinct approved HNK-MAV study models. TEOLOGICO_ESPIRITUAL is foundational; the other two are derived from it.
4. Immutable source identity requires repository, path, commit SHA, blob SHA, content ID/version, content type, editorial status and approval reference.
5. Runtime definitions are referenced as separately versioned immutable artifacts (repository, path, commit SHA, blob SHA, definition ID/version), not inlined in catalog records.

**Implementation scope:** create the independent catalog package, structural validator and evidence-driven admission evaluator using the existing Quest Engine renderer-coverage assertion. This approval does not grant rights, approve source content, clear HNK-MAV publication, make any entry previewable/executable by default, or authorize private reflection persistence, XP, Day progression, agents or a second runtime.

**Initial implementation files:**
- `packages/practice-catalog/package.json`
- `packages/practice-catalog/tsconfig.json`
- `packages/practice-catalog/tsconfig.test.json`
- `packages/practice-catalog/src/types.ts`
- `packages/practice-catalog/src/validation.ts`
- `packages/practice-catalog/src/admission.ts`
- `packages/practice-catalog/src/index.ts`
- `packages/practice-catalog/src/loader.ts`
- `packages/practice-catalog/test/catalog.test.mjs`

**Status discipline:** the package typecheck and 15 focused unit tests passed in GitHub Actions run [50695077032](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695077032), commit `9763ebaea6d99436daac4dd50152fd4869d3ec23`. The `/practice` read-only integration is published on `main`. The full `@hnk/web` typecheck exposed two existing TS7016 declaration errors in unrelated files (`app/_components/LivingBook.tsx` and `app/laboratorio/glifos/HnkGlyph.tsx`); these were not modified. A focused `tsconfig.practice.json` validates the integrated route and passed in CI run [50695243013](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695243013), commit `4a2e90e338ea612d35336e56ba4ecb076d94bc03`. No production build, browser E2E, preview admission, executable practice or release is claimed.


**Historical validation attempt (superseded):** the first local/tooling attempt could not obtain pnpm 12.1.0, and the first CI attempt exposed a Node ESM import issue. A focused GitHub Actions workflow was then added. Its successful results are recorded below; the earlier PENDING status is no longer current.


**Implementation follow-up:** added `loadPracticeCatalog` as a side-effect-free in-memory loader. It validates each record, rejects duplicate stable `practice_id` identities, reports per-entry errors, and never treats the stored admission level as authority. The public package index exports the loader. The focused test suite now contains 18 tests. Additional cases cover verified renderer evidence and rejection of HNK-KODE translation links that do not identify the official HNK-MAV repository. Execution subsequently passed in CI run [50695077032](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695077032): 15 tests passed, 0 failed.


**Portal integration files published:** `apps/web/package.json`, `apps/web/next.config.ts`, `apps/web/app/practice/catalog-data.ts`, `apps/web/app/practice/page.tsx`, and `apps/web/app/practice/page.module.css`. The page uses the catalog loader and exposes six separate domains. The source array is intentionally empty; only structurally valid metadata can be rendered, and the page provides no preview or execution action. HNK-MAV Christian content and Kardecist study remain distinct domains.

**Focused CI workflow:** `.github/workflows/practice-catalog-validation.yml` installs pnpm 12.1.0, resolves only the selected dependency closure, compiles the Quest Engine renderer-coverage contract, typechecks the catalog, runs its 16 tests and typechecks the Portal integration. The catalog typecheck, all 16 unit tests and focused Portal-route typecheck passed in CI run [50695422931](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695422931).


**Portal typecheck scope note:** the repository-wide web typecheck is currently blocked by two unrelated pre-existing missing declaration files for imported `.mjs` modules. The focused Practice-route project configuration includes only `app/practice/**/*.ts(x)` and `next-env.d.ts`, so it validates the changed integration without hiding or altering those unrelated failures. Its CI result passed in run [50695243013](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695243013).


**Final status for this approval slice:** catalog package typecheck PASS; renderer-contract compilation PASS; 18/18 catalog unit tests PASS; focused `/practice` route typecheck PASS. The broader web typecheck remains blocked only by the two pre-existing unrelated TS7016 errors noted above. Production build, browser E2E, live source-evidence integration and executable practice admission remain NOT RUN / NOT APPROVED.


**Latest verification:** GitHub Actions run [50695422931](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695422931), commit `d272bf3d03c54f75492f12552f0758ea78634690`, completed successfully. Renderer-contract compilation, catalog typecheck, 16/16 unit tests and focused Portal-route typecheck all passed. The added tests confirm that stored `admission.level = EXECUTABLE` cannot bypass rights gates and that missing safety review blocks execution.


## 15. First biblical content readiness audit — 2026-12-20

Published `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md` after read-only inspection of the official HNK-MAV repository at commit `cd6c6ad67577fa2da8988ec9b9d0ccff0053eb41`.

Findings: Salmo 23 and Salmo 91 have approved biblical text files, but TE, TD and FE remain NOT_INICIADO. The detailed HNK-MAV operational package SPEC-ESTUDOS-HNK-001 v0.1.1 remains EM_REVISAO, and the source records inspected do not expose individual content_id/version for the canonical text. No CODEX-HNK reproduction/distribution rights evidence was identified. The catalog must remain empty for biblical entries until these gates are resolved.

The audit recommends Salmo 23 as the first biblical candidate, subject to owner confirmation. This is a sequencing recommendation only; it does not initiate studies or approve the HNK-MAV operational package. HNK-MAV editorial authority remains independent.

**Validator correction:** the catalog now rejects any BIBLICAL_CHRISTIAN entry missing one of the three distinct study-model references or their required foundational/derived relationship. The evaluator verifies immutable source and approval evidence for all three models before PREVIEWABLE or EXECUTABLE. CI run [50695649381](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695649381) passed: renderer-contract compilation, catalog typecheck, 18/18 tests and focused Portal-route typecheck.


## 16. HNK-MAV operational package cross-project review — 2026-12-20

Published `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md` as a read-only review. No HNK-MAV repository files were modified.

The review found that approved DEC-2026-12-20-005 establishes the official dependency chain TE → TD → FE (official), while FE-NA is a separate optional contextual modality derived from TE and may dialogue with TD. The detailed HNK-MAV specification still says FE derives directly from TE in its main table and prerequisite, although the FE template/checklist already require TD approval. The specification remains EM_REVISAO.

The CODEX-HNK catalog V1 currently encodes FE as derived from TE. This is now a proposed correction, not an implementation change. Owner approval is required before updating the accepted catalog contract, validator, tests and schema version. The review also records the open FE-NA metadata classification and content_id/version mapping questions.

The CODEX-HNK catalog remains empty for biblical content. The HNK-MAV operational package must be formally approved before any official TE begins; no source text, study or rights grant is inferred.


## 17. Owner approval — HNK-MAV TE/TD/FE dependency correction — 2026-12-20

**Owner response:** SIM. The correction proposal in `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md` is APPROVED for the CODEX-HNK catalog contract.

**Accepted rule:** TE is FOUNDATIONAL; TD is DERIVED from TE; official FE is DERIVED from TD while retaining explicit TE lineage. FE-NA remains a separate optional contextual modality derived from TE and may dialogue with TD; it is not a fourth mandatory model and does not replace official FE.

**Versioning decision:** increment `@hnk/practice-catalog` schema from 1.0.0 to 2.0.0. The data shape remains the same, but accepted validation semantics change incompatibly, so a major version prevents silent reinterpretation of old records. The Portal catalog data remains empty; no record migration is needed.

**Scope boundary:** approval applies only to CODEX-HNK catalog contract. HNK-MAV `SPEC-ESTUDOS-HNK-001` remains EM_REVISAO. No HNK-MAV repository file, biblical text or study was changed or approved; no reproduction/distribution rights, preview admission or executable practice is granted.

**Implementation:** `packages/practice-catalog/src/types.ts`, `validation.ts` and `test/catalog.test.mjs` updated. Validator requires all three model references, TE foundational, TD derived from TE, and official FE derived from TD with a separate `foundation_ref` to TE. Admission continues to verify source and approval evidence for each required model. CI validation pending at the time of this record.


**Linhagem explícita da FE:** a referência do modelo FE registra `derived_from: TERAPEUTICO_DEVOCIONAL` e, em campo separado, `foundation_ref: TEOLOGICO_ESPIRITUAL`. Isso evita comprimir duas relações distintas em um único campo e permite validar a dependência imediata e a matriz teológica de origem.


**CI evidence for schema 2.0.0:** GitHub Actions run [50696826483](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50696826483), tested code commit `681476559e664b353d54d39cd68edde43a713a6c`, PASS. Renderer-contract compilation, catalog typecheck, 20/20 unit tests and focused `/practice` route typecheck passed. Tests explicitly verify TD derives from TE, official FE derives from TD, FE separately references TE through `foundation_ref`, and omission of that foundational link is rejected. Full web build, browser E2E, source rights, content admission and release remain unclaimed.


## 18. HNK-MAV operational specification follow-up — 2026-12-20

Owner response **AS** authorized continuation of the next stage: reconcile the HNK-MAV operational study specification with approved DEC-2026-12-20-005. HNK-MAV `02_ESTUDOS/ESPECIFICACAO_OPERACIONAL_TE_TD_FE.md` revised to version 0.1.2 and committed as `127c71ebf09631e99da5006ea94263f0ee6441be`; document status remains **EM_REVISAO**. Corrections: TE → TD → official FE; official FE derives from approved TD and preserves explicit TE lineage; FE-NA remains optional/contextual, derived from TE with independent identity/approval; production flow and pilot table updated. This AS did not approve the HNK-MAV specification, initiate any biblical study, alter approved biblical text or grant rights. Separate template/checklist artifacts remain to be located and checked; no update to them is claimed.


## 19. HNK-MAV operational package — templates/checklist/protocol alignment — 2026-12-20

**Owner response:** AS authorized continuation of the template/checklist audit and document regularization. It did not approve the HNK-MAV operational specification.

The recursive HNK-MAV repository tree was inspected and the exact TE, TD, FE and FE-NA templates, production checklist, production protocol, README, legacy production flow and three reference-model documents were read. Five inconsistencies were corrected directly on HNK-MAV `main`:

- Checklist: official FE now explicitly requires approved TD and identified TE lineage.
- Production protocol: FE official is described as deriving immediately from TD, with TE retained as theological foundation; cross-review checks both links.
- Studies README: documents TE → TD → FE official, distinguishes optional FE-NA and links its template/decision.
- Legacy production flow: removes text adaptation from study workflow; text changes require a separate editorial process.
- Reference FE model: defines the official general-audience FE, direct TD dependency and 20-minute limit.

HNK-MAV commits:
- checklist: `ca2811ec1547c61e96e6aeef56d0197e085dbc9e`
- protocol: `7a7db03becca61041e550af919a084b1c4e4c783`
- README: `6d8d20d7cecf413d0777acfc70747f31f06ecb2e`
- production flow: `207bea876638dd045f995883fbaedc9239a0d705`
- FE reference model: `fca32367bf50ed99ab356d70ec47c15a0f3b9250`

The TE, TD, FE and FE-NA templates themselves were audited and did not require changes for this dependency correction. The HNK-MAV specification remains version 0.1.2 and **EM_REVISAO**. No study was initiated, no biblical text was altered, and no rights were granted. The next step is to present the consolidated operational package for the owner's explicit editorial decision; the earlier recorded gap about locating templates/checklists is superseded by this completed audit.


## 20. HNK-MAV operational package consolidation — 2026-12-20

The template/checklist audit is complete and the document alignment work is recorded in §19. A consolidated decision brief was created in the official HNK-MAV repository:

`02_ESTUDOS/REVISAO_CONSOLIDADA_PACOTE_OPERACIONAL_TE_TD_FE_2026-12-20.md` — commit `45db2c8cfa5910b8db392e1894392ac4eb1a051e`.

The brief keeps SPEC-ESTUDOS-HNK-001 v0.1.2 at **EM_REVISAO** and requests explicit owner disposition on:
1. Whether to approve the operational specification or request further adjustments.
2. How FE-NA is represented as an optional contextual modality without becoming a fourth mandatory base study model.
3. How permanent content IDs and editorial versions are assigned/resolved for existing approved biblical text records.
4. Confirmation that TEMPLATE describes a template artifact, not an editorial approval status for an instantiated study.

The production protocol was aligned and versioned v1.0.1; latest HNK-MAV commit for it is `1b370bf84a69580a52a8836eec9718851ef102fa`. Its protocol status is APROVADO_PELO_RESPONSAVEL / technically published; it does not approve the separate operational specification.

No official TE, TD, FE or FE-NA study was initiated; Salmos 23 and 91 remain NÃO_INICIADO for all study models. No biblical text was altered, no rights were granted, and no CODEX-HNK catalog content was admitted.


Protocol verification note: the version-history table formatting was corrected after read-back; latest HNK-MAV protocol commit: `1b370bf84a69580a52a8836eec9718851ef102fa`.


## Owner approval and canonical identity migration — 2026-12-20

The owner replied **AS** to the consolidated HNK-MAV operational package. This was recorded as explicit approval of SPEC-ESTUDOS-HNK-001 v0.1.2 and its harmonized operational package, under HNK-MAV decision `DEC-2026-12-20-006` (commit `66a7dd81f62da78e39986e0019b82eb806164cdc`).

Approved decisions:
- FE-NA remains an optional contextual modality, represented as `study_model: FOCADO_ESPIRITUALIDADE`, `delivery_context: NA_RECOVERY`, `content_variant: FE-NA`; it is not a fourth mandatory base model.
- `TEMPLATE` identifies a template artifact, not an instantiated study's editorial status.
- Existing canonical text identity/version reconciliation must use primary editorial evidence, preserve legacy identifiers and a mapping/provenance register, and never infer content_id/version from filenames, passage IDs, commit dates or approval status.
- HNK-MAV created `00_GOVERNANCA/REGISTROS/REGISTRO_MIGRACAO_IDENTIDADE_VERSAO_TEXTOS_CANONICOS.md` (commit `3b770e02df051b2e1464cdf4bf3c4e1088bfb8b0`). Initial inventory records Salmo 23 and Salmo 91 content_id as PENDENTE_DE_IDENTIFICACAO and editorial version as VERSAO_NAO_DETERMINADA pending primary evidence.

Latest known HNK-MAV records:
- Spec v0.1.2 approved; final status reconciliation commit `be94598557fc4cb4895958767d3805df36680891`.
- Consolidated review approved; final status reconciliation commit `226a1eab09c4afdc675db294ea952f96fb293964`.
- FE-NA template metadata harmonized; commit `a1963fcd13d33d01fe8f04c72f6138d448bc06ca`.
- Status/version policy with template semantics and migration rules; commit `9e670cd5ddedba0ee4e53ecd3c259a09e03ecd09`.
- Conceptual data schema with delivery_context/content_variant; commit `bb9670d93cd972f566a11efa6532735ccf8ecf72`.

This approval does not start any official study, alter canonical biblical text, grant external reproduction/distribution rights, or admit content into CODEX-HNK Portal. Salmo 23 and Salmo 91 studies remain NOT_INICIADO.


## 13. Historical scope wording superseded — DEC-2026-12-21-007

On 2026-12-21 the owner expressly approved the modular integration correction recorded in DEC-007. This supersedes the absolute exclusion wording in the original §3 and any earlier status statements that prohibit consultation or selective use. It does not supersede project independence, the no-write rule for the source repository, editorial authority, rights checks, or provenance requirements. The chat records CHAT-001 and CHAT-002 are historical records and must be read with their explicit supersession notes and CHAT-003/DEC-007.



## 14. Tarefa 03 — consolidação de governança e avaliação da arquitetura V2

**Data de início:** 2026-12-21  
**Aprovação:** AS explícito do proprietário  
**Estado:** CONCLUÍDA COM DECISÕES ARQUITETURAIS PENDENTES — proposta V2 e dossiê publicados; decisões finais reservadas ao proprietário.

A Tarefa 03 foi iniciada após o encerramento delimitado da Tarefa 02. Foram publicados:

- `docs/architecture/CODEX_HNK_ARCHITECTURE_EVOLUTION_V2.md` — proposta de evolução arquitetural, não canônica;
- `docs/governance/T03_GOVERNANCE_AND_ARCHITECTURE_V2_ASSESSMENT_2026-12-21.md` — consolidação de governança, matriz de autoridade, glossário de estados e avaliação crítica;
- `docs/governance/HNK_CENTRAL_DECISION_INDEX_V1.md` — índice central de navegação e precedência;
- `docs/governance/chat-history/CHAT-2026-12-21-006-T03-ARCHITECTURE-V2.md` — registro desta etapa.

A conferência documental e bibliográfica confirma que o *Liber KKK*, de Peter J. Carroll, organiza cinco operações em cinco níveis. Isso confirma a estrutura do texto-fonte, não a universalidade da taxonomia, a realidade de alegações metafísicas ou a eficácia das operações.

**Classificação vigente:**
- Arquitetura V2: PROPOSTA / EM AVALIAÇÃO.
- Matriz 5 operações × 5 níveis: PROPOSTA / NÃO APROVADA.
- Matriz de compatibilidade teológica e espiritual: PROPOSTA.
- Prioridade Evocação e Invocação: proposta de sequência documental.
- Agentes-HNK e dimensão astral-virtual: conceitos não definidos; capacidades não implementadas.
- Constituição de Lucidez V1 e mapa de autoridade: permanecem vigentes, sem alteração.

**Lacuna constitucional registrada:** a Constituição de Lucidez V1 consultada contém a Lei Máxima do Amor e referência aos ensinamentos de Deus–Jesus, mas não formaliza em cláusula identitária todos os elementos da posição cristã pentecostal recuperada em “Aprovação e próxima etapa.txt”. A declaração permanece documentada como posição do criador em fonte de conversa; sua incorporação constitucional exige decisão expressa e revisão própria.

A AS de início não autorizou prática espiritual, promoção canônica, alteração constitucional, mudança de autoridade entre projetos ou escrita em HNK-KODE/Bíblia HNK-MAV. A primeira fase permaneceu documental, histórica, conceitual e comparativa. A T03 foi encerrada com os entregáveis publicados e as decisões reservadas apresentadas ao proprietário; o encerramento da avaliação não aprova a matriz 5×5 nem os demais elementos V2.


## 15. Tarefa 04 — auditoria do núcleo canônico e dos contratos

**Data de início:** 2026-12-21  
**Aprovação:** AS explícito do proprietário  
**Estado:** EM EXECUÇÃO — auditoria documental concluída; remediação bloqueada por decisão sobre Lucidity V1.

Relatório: `docs/audits/T04_CORE_CANON_AND_CONTRACTS_AUDIT_2026-12-21.md`. Registro de etapa: `docs/governance/chat-history/CHAT-2026-12-21-007-T04-CORE-CONTRACTS-AUDIT.md`.

Achado bloqueador F-01: `packages/lucidity-contract/lucidity-record-v1.schema.json` exige o modelo `id/kind/statement/status/provenance/epistemic/audit`, enquanto `packages/lucidity-contract/src/index.mjs` emite `schemaVersion/subjectId/subjectType/state/axes/references`. Os testes existentes verificam apenas o runtime e não a conformidade com o schema. A T04 não pode declarar Lucidity V1 estabilizado antes de decisão do proprietário, remediação versionada e testes de conformidade.

Outros achados F-02 a F-07: schemas permissivos em níveis internos; proveniência incompleta de snapshots de fontes internas; inventário de biblioteca ainda em `CONTENT_AUDIT_PENDING`; ausência de suíte dedicada identificada para Canon Contract; envelope de validação inconsistente nas APIs; e uniões de tipo enfraquecidas por `| string`.

Verificações estruturais pontuais confirmaram 26 fontes inventariadas, 49 domínios HNK 7×7, 22 itens canônicos alinhados a 22 promoções Human Gate e grafo gerado com 85 nós/28 arestas válidas na amostra. Não foram executados testes pnpm/CI, E2E ou consultas ao Supabase live. Nenhum cânone ou fundamento ontológico foi alterado e nenhum repositório independente foi modificado.
