# HNK Practice — First Biblical Content Readiness Audit

**Date:** 2026-12-20  
**Status:** AUDIT COMPLETE — NO BIBLICAL PRACTICE ELIGIBLE FOR ADMISSION  
**Scope:** Read-only review of official HNK-MAV source status, study-model prerequisites, catalog identity requirements, rights evidence and current CODEX-HNK runtime boundary.

## 1. Executive finding

The official HNK-MAV repository contains approved biblical text files for Psalms 23 and 91. Neither passage currently has the three official study models (TE, TD and FE) initiated. In addition, the operational specification and production package for TE/TD/FE remain in review, and the approved text files do not expose a complete individual content_id plus editorial version record required by the catalog contract.

**Decision:** do not create or admit either passage as a biblical HNK Practice catalog entry yet. Do not copy the approved text into CODEX-HNK, display it as a preview, or create an executable practice. The public availability of the GitHub repository is not a rights grant.

## 2. Source evidence

Official HNK-MAV repository: bibliahnkmav/biblia-hnk-mav  
Inspected immutable main commit: cd6c6ad67577fa2da8988ec9b9d0ccff0053eb41

| Candidate | Canonical text path | Git blob SHA | Text status | TE / TD / FE status |
|---|---|---|---|---|
| Salmo 23 | 01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/TEXTO_HNK_MAV_APROVADO.md | c9b1b769083ae90c1beec254459ab00751ac59f0 | APROVADO — redação editorial consolidada | NÃO_INICIADO / NÃO_INICIADO / NÃO_INICIADO |
| Salmo 91 | 01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/TEXTO_HNK_MAV_APROVADO.md | 5ec89ff30fd5d288e4cf16f987e370c938ac3e6c | APROVADO — vv. 1–16 com aprovação individual registrada | NÃO_INICIADO / NÃO_INICIADO / NÃO_INICIADO |

Status evidence:
- Salmo 23: 01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/NOTA_DE_STATUS_DA_CONSOLIDACAO.md.
- Salmo 91: 01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/NOTA_DE_STATUS_DA_CONSOLIDACAO.md and STATUS_E_AUDITORIA.md.

The HNK-MAV status table independently confirms both biblical texts as approved and all three official study models as NOT_INICIADO.

## 3. Mandatory HNK-MAV operational package gate

The operational specification is:

- ID: SPEC-ESTUDOS-HNK-001
- Version: 0.1.1
- File: 02_ESTUDOS/ESPECIFICACAO_OPERACIONAL_TE_TD_FE.md
- Status: **EM_REVISAO — pacote operacional para validação do responsável**.

The specification expressly says no official TE has been started for any passage and that studies must not begin before approval of the operational package. The HNK-MAV status register repeats this gate. The structural decision making TE/TD/FE mandatory per passage is approved, but the detailed operational specification, templates and checklist remain in review.

Therefore the next HNK-MAV action is not to draft a TE immediately. It is to complete the owner review and explicit approval of the operational package. After that:
1. Create the official TE for the selected passage from zero.
2. Review and approve the TE.
3. Only then produce TD and FE from the approved TE.
4. Register each model as its own editorial item with its own identity, version, status, sources and approval evidence.
5. Consider FE-NA only if a distinct recovery/NA context is deliberately selected; it is not a substitute for the general FE model.

## 4. Catalog identity and provenance gaps

The HNK-MAV conceptual data model requires each individual content item to have:
- permanent content_id;
- independent editorial version;
- content_type and, for study content, study_model;
- passage relation;
- editorial status;
- approval evidence and source provenance.

The inspected approved-text files and their passage status notes do not expose an individual content_id and editorial version for the canonical text record. Salmo 91 has a passage ID (PASS-SAL-091), but a passage ID is not a substitute for an individual content ID. No value is inferred here.

Before catalog admission, HNK-MAV must provide or formally map the exact canonical content identity and version for the biblical text and each of the three study models. The CODEX catalog must pin the HNK-MAV repository, path, commit, blob SHA, content ID, content version, content type, editorial status and approval reference.

## 5. Rights and display gate

No explicit rights decision was identified in the inspected source/status records authorizing CODEX-HNK to reproduce or distribute the biblical text or study material in the Portal. A public repository or readable URL is not permission.

A separate rights decision must specify the authorized use and scope, including whether it permits:
- metadata listing;
- preview/display of the source or study content;
- execution in the HNK Practice runtime;
- distribution through CODEX-HNK.

Editorial approval by HNK-MAV and technical integration by CODEX-HNK are separate from this rights decision. No permission is inferred from repository ownership or public visibility.

## 6. Runtime and Portal readiness

Existing technical capabilities:
- @hnk/quest-engine defines hnk.practice_definition separately from Day definitions.
- QuestRuntime supports local completion for a generic practice definition without invoking canonical Day completion.
- assertQuestRendererCoverage verifies every required phase has a renderer.
- The catalog admission evaluator now requires all three distinct HNK-MAV study models on every biblical entry and verifies their source/approval evidence before an entry can become PREVIEWABLE.
- The /practice route is connected to the structural catalog loader, but the catalog data array is intentionally empty.

Remaining technical gap:
- apps/web/app/_runtime/WebHnkRuntime.tsx currently re-exports the Day001 runtime provider; a dedicated generic Portal practice runtime/renderer adapter has not been demonstrated by this audit.
- No immutable runtime definition, renderer-coverage evidence, safety/privacy review or executable first-practice flow is registered for either Psalm.
- No source text is copied into CODEX-HNK.

The generic Quest Engine is reusable; this does not prove that a generic practice flow is already integrated into the web application.

## 7. Product-document status

docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md and docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md remain **Draft for product review**. They guide the experience but do not constitute approval of a first practice or its content.

The Portal currently supports metadata discovery only. It does not begin a practice, persist practice progress, or claim a released experience.

## 8. Catalog validator correction

The owner-approved catalog decision requires all three study models on every biblical catalog entry. The initial implementation checked missing study models only at the EXECUTABLE gate, which could allow an incomplete biblical record to be listed or previewable.

That was corrected:
- structural validation now rejects a BIBLICAL_CHRISTIAN entry missing any of TE, TD or FE;
- TE must be marked FOUNDATIONAL;
- TD and FE must be marked DERIVED from TE;
- the admission evaluator verifies the immutable source and approval evidence for all three models before allowing PREVIEWABLE or EXECUTABLE;
- tests cover missing models, incorrect derivation, unverified study-model approval, rights bypass and safety review.

Latest CI run: https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50695649381. The catalog typecheck, renderer-contract compilation, 18 unit tests and focused Portal-route typecheck passed.

## 9. Recommendation and next owner decision

**Recommended first biblical candidate: Salmo 23**, subject to owner confirmation. Its text is approved and its status is explicit. This recommendation is only a sequencing proposal; it does not start a study, approve the operational package, grant rights or authorize catalog admission. Salmo 91 remains a valid later candidate, but its approved text and interpretive safeguards also require the full study sequence.

The next owner decision is whether to prioritize Salmo 23 after the HNK-MAV operational TE/TD/FE package has been reviewed and formally approved. Until then, keep the CODEX-HNK catalog empty for biblical content.

## 10. Non-claims

This audit does not:
- approve or modify any HNK-MAV text;
- initiate or approve TE, TD, FE or FE-NA;
- grant reproduction or distribution rights;
- create a catalog entry for either Psalm;
- declare a practice previewable or executable;
- certify the Portal as released or operational.

All HNK-MAV editorial authority remains with HNK-MAV. CODEX-HNK records the source and applies its own independent technical admission gates.
