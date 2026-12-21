# HNK-MAV TE/TD/FE Operational Package — Cross-Project Review

**Date:** 2026-12-20  
**Status:** CROSS-PROJECT REVIEW AND DOCUMENT ALIGNMENT FOLLOW-UP RECORDED; HNK-MAV SPECIFICATION REMAINS EM_REVISAO  
**Scope:** Read-only review of SPEC-ESTUDOS-HNK-001 v0.1.1, its templates/checklist, DEC-2026-12-20-005 and the accepted CODEX-HNK catalog contract. No HNK-MAV files were modified.

## 1. Executive finding

The HNK-MAV operational package remains EM_REVISAO. Its structural rule that TE, TD and FE are mandatory per biblical passage is approved, but the detailed specification and templates still require formal owner validation.

A material dependency inconsistency exists between the detailed specification and the approved DEC-2026-12-20-005:

- The specification's main table and FE prerequisite say FE derives directly from TE.
- DEC-2026-12-20-005 says the **official FE derives directly from the approved TD**, while retaining an explicit link to the approved TE.
- The FE template and checklist already require both TE and TD, which aligns with the approved decision.
- FE-NA is a separate contextual modality derived from TE and may dialogue with TD; it does not replace the general FE.

The accepted CODEX-HNK catalog V1 currently models both TD and FE as derived directly from TE. That contract now needs a justified correction before any biblical catalog entry is created.

## 2. Reviewed HNK-MAV documents

| Document | Version / SHA | Current status |
|---|---|---|
| SPEC-ESTUDOS-HNK-001 | v0.1.1 / 22c352bf1432d8471061cad054ef029e5789384c | EM_REVISAO |
| DEC-2026-12-20-005 | e3edb2dadbfb02c334cb24906375d38c99c77f95 | APROVADA |
| TEMPLATE_TE.md | 691dd0e2c70e0ea0341704a297ca10e2400c6193 | TEMPLATE |
| TEMPLATE_TD.md | 1020cb76ff23fe748d0ddbe7514c635e15b15d50 | TEMPLATE |
| TEMPLATE_FE.md | e9bc1051afbc311e7acb16a93c2e5fd2b1fd4c51 | TEMPLATE |
| TEMPLATE_FE_NA.md | 9e3e62e5b9e230f86b738873d6b677cb710f3f24 | TEMPLATE |
| CHECKLIST_PRODUCAO_REVISAO_APROVACAO.md | 7d887ce6dc6f28c2626b05cd5007c3c288bd1511 | Checklist de trabalho |

## 3. Confirmed dependency model from approved DEC-2026-12-20-005

The approved decision establishes:

1. **TE — Teológico-Espiritual:** foundational matrix.
2. **TD — Terapêutico-Devocional:** derived from the approved TE.
3. **FE official — Focado para Espiritualidade:** derived directly from the approved TD and explicitly linked to the approved TE.
4. **FE-NA:** optional, separate contextual preaching material for recovery/NA settings; derived from the approved TE and may dialogue with TD. It does not replace the general FE.

The general FE and FE-NA have separate identities, versions, statuses, sources, templates and approvals. FE-NA is not a fourth mandatory base study model for every passage.

## 4. Specification inconsistencies requiring correction

### 4.1 Main architecture table

SPEC-ESTUDOS-HNK-001 section 3 currently says both TD and FE derive from TE. The FE row should instead say that the official FE derives from TD and retains its explicit TE foundation. FE-NA should be identified as an additional contextual modality, not a replacement for FE.

### 4.2 FE prerequisite

Section 7.2 currently says FE can begin after TE validation. Under DEC-2026-12-20-005, the official FE also requires an approved TD version. The FE template already records both te_content_id/te_version and td_content_id/td_version, and the checklist already requires both approvals.

### 4.3 Production sequence

Section 9 currently permits FE production after TE approval. The sequence should distinguish:
- TE → review/approval;
- approved TE → TD → review/approval;
- approved TD + linked approved TE → official FE → review/approval;
- approved TE, with TD optional as contextual support → FE-NA, only when a recovery/NA context is deliberately selected and official NA sources are consulted.

### 4.4 FE-NA model classification

The conceptual Banco Mestre model defines three base study_model values. TEMPLATE_FE_NA uses study_model: FE-NA, which is not one of those three values. The operational package should define whether FE-NA is represented as a distinct content variant/delivery context or as an extended study_model value. It must remain separately identifiable and must not count as a replacement for the mandatory general FE.

### 4.5 Template versus content status

The templates use status: TEMPLATE in their metadata, while the HNK-MAV editorial status vocabulary contains states such as RASCUNHO, EM_REVISAO, AGUARDANDO_APROVACAO, APROVADO and PUBLICADO. Clarify that TEMPLATE describes the template artifact itself; an instantiated study record begins at an editorial state such as RASCUNHO. Do not treat TEMPLATE as approval or as a valid content status.

### 4.6 Content identity

The approved text files and passage status notes inspected in the first-content audit do not expose individual content_id and editorial version for the canonical text record. The package should specify how existing approved texts receive or resolve permanent content IDs and versions without changing their wording or confusing passage_id with content_id.

## 5. Proposed CODEX-HNK contract correction

The current CODEX-HNK catalog design and validator require:
- TEOLOGICO_ESPIRITUAL as FOUNDATIONAL;
- TERAPEUTICO_DEVOCIONAL as DERIVED from TEOLOGICO_ESPIRITUAL;
- FOCADO_ESPIRITUALIDADE as DERIVED from TEOLOGICO_ESPIRITUAL.

To align with the later approved HNK-MAV DEC-2026-12-20-005, propose:
- keep TEOLOGICO_ESPIRITUAL as FOUNDATIONAL;
- keep TERAPEUTICO_DEVOCIONAL as DERIVED from TEOLOGICO_ESPIRITUAL;
- change FOCADO_ESPIRITUALIDADE to DERIVED from TERAPEUTICO_DEVOCIONAL, while retaining its direct source and approval reference and the passage's TE lineage;
- keep FE-NA outside the three required base models in this V1; define a separately versioned optional context/variant only if CODEX later needs to publish that modality.

The current package has no biblical catalog entries, so no existing content record would need migration. Nevertheless, changing this relationship changes an accepted contract and requires explicit owner approval, a versioning decision and updated tests/docs before code changes.

## 6. Existing gates remain in force

- SPEC-ESTUDOS-HNK-001 v0.1.1 remains EM_REVISAO; no official TE may begin until the operational package is formally approved.
- The HNK-MAV text for Psalms 23 and 91 is approved, but their TE, TD and FE remain NÃO_INICIADO.
- No content_id/version may be invented.
- No reproduction or distribution rights are inferred from public repository visibility.
- CODEX-HNK cannot approve HNK-MAV editorial documents or modify HNK-MAV source text.
- The CODEX catalog remains empty for biblical content until all source, study-model, identity, rights, safety and runtime gates pass.

## 7. Owner decisions requested

1. Approve the dependency correction for CODEX-HNK: TE → TD → official FE, with FE-NA remaining a separate optional modality based on TE.
2. Confirm that FE-NA is represented as an optional delivery variant/context, not as a fourth mandatory base study model.
3. Confirm whether Salmo 23 should be the first passage prioritized after formal approval of SPEC-ESTUDOS-HNK-001.

**No implementation change is authorized by this review memo.** The current catalog contract and validator remain as-is until the owner approves the proposed correction. No HNK-MAV file was changed.


## 7. Owner response and disposition — 2026-12-20

The project owner approved the CODEX-HNK correction proposal with the response **SIM**. The accepted catalog dependency chain is TE → TD → official FE; FE-NA remains a separate optional contextual modality and is not a fourth mandatory base model. CODEX-HNK schema version 2.0.0 is selected because the dependency validation semantics change incompatibly. This approval does not approve HNK-MAV SPEC-ESTUDOS-HNK-001, which remains EM_REVISAO, and does not modify HNK-MAV files or grant content rights.


**Implementation-level lineage clarification:** in the CODEX-HNK schema 2.0.0 representation, official FE records both `derived_from: TERAPEUTICO_DEVOCIONAL` and `foundation_ref: TEOLOGICO_ESPIRITUAL`. The separate fields preserve immediate derivation and explicit foundational lineage without conflating them.


## 8. Follow-up after owner authorization to proceed — 2026-12-20

The owner responded **AS** to proceed with the next stage. The HNK-MAV operational specification `02_ESTUDOS/ESPECIFICACAO_OPERACIONAL_TE_TD_FE.md` was revised in the HNK-MAV repository to version 0.1.2, retaining status **EM_REVISAO**. Core dependency language now states TE → TD → official FE; official FE requires approved TD and keeps explicit TE lineage; FE-NA is an optional contextual modality derived from TE, with its own record and approval. Production flow and pilot status table were aligned. HNK-MAV commit: `127c71ebf09631e99da5006ea94263f0ee6441be`.

**Not approved:** the operational specification itself remains EM_REVISAO. The owner’s AS authorized continuation/revision and was not treated as editorial approval. No biblical study was initiated, no text was changed, and no rights were granted.

**Remaining review gap:** separate template/checklist files were not identified in the inspected scope; the specification revision explicitly avoids claiming those files were updated. Their exact paths must be located and audited before the operational package can be submitted as complete. After that, present the consolidated 0.1.2 package for the owner’s explicit editorial decision.


## 9. Template, checklist and protocol audit — 2026-12-20

Owner response **AS** authorized continuation to locate and audit the exact HNK-MAV templates, checklist and production documents. The repository tree was inspected recursively; the following files were located and read in full:

- `02_ESTUDOS/TEMPLATE_TE.md` — SHA `691dd0e2c70e0ea0341704a297ca10e2400c6193`
- `02_ESTUDOS/TEMPLATE_TD.md` — SHA `1020cb76ff23fe748d0ddbe7514c635e15b15d50`
- `02_ESTUDOS/TEMPLATE_FE.md` — SHA `e9bc1051afbc311e7acb16a93c2e5fd2b1fd4c51`
- `02_ESTUDOS/TEMPLATE_FE_NA.md` — SHA `9e3e62e5b9e230f86b738873d6b677cb710f3f24`
- `02_ESTUDOS/CHECKLIST_PRODUCAO_REVISAO_APROVACAO.md` — SHA `7d887ce6dc6f28c2626b05cd5007c3c288bd1511`
- `02_ESTUDOS/PROTOCOLO_PRODUCAO_ESTUDOS_HNK_MAV.md` — SHA `2e8f1128ecb440c27b75610a81ce78a732da226e`
- `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/FLUXO_DE_PRODUCAO.md` — SHA `323a982f784bf33131fce647c752deb9a3bedea4`
- `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/MODELO_TEOLOGICO_ESPIRITUAL.md` — SHA `00e065a571bc607c4bd3c2ac25914b3233ccb65b`
- `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/MODELO_TERAPEUTICO_DEVOCIONAL.md` — SHA `f1b0bb1fb27dac07d2794d97db918099ec938212`
- `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/MODELO_FOCADO_ESPIRITUALIDADE.md` — SHA `5fc90be1619a5df4fbd9a2d2efeab21b27b8af46`

### Findings and changes

The TE and TD templates were consistent with their intended roles. The FE and FE-NA templates already expressed the correct direct dependencies and separate identities. The checklist contained a legacy FE subsection that required TE but did not explicitly require approved TD; the protocol needed more explicit language that FE's immediate devotional source is TD; the README described FE as derived from TE; and the legacy production flow referred to adapting the biblical text during study production. The generic FE model also needed to distinguish official FE from the optional FE-NA context.

The following HNK-MAV files were updated directly on `main`:

| File | Commit |
|---|---|
| `02_ESTUDOS/CHECKLIST_PRODUCAO_REVISAO_APROVACAO.md` | `ca2811ec1547c61e96e6aeef56d0197e085dbc9e` |
| `02_ESTUDOS/PROTOCOLO_PRODUCAO_ESTUDOS_HNK_MAV.md` | `7a7db03becca61041e550af919a084b1c4e4c783` |
| `02_ESTUDOS/README.md` | `6d8d20d7cecf413d0777acfc70747f31f06ecb2e` |
| `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/FLUXO_DE_PRODUCAO.md` | `207bea876638dd045f995883fbaedc9239a0d705` |
| `04_FONTES_E_PESQUISA/03_MODELOS_DE_ESTUDO/MODELO_FOCADO_ESPIRITUALIDADE.md` | `fca32367bf50ed99ab356d70ec47c15a0f3b9250` |

The TE, TD, FE and FE-NA templates were not changed because the audited content did not require edits for this correction. Their TEMPLATE status remains unchanged.

### Current state and limits

- HNK-MAV specification: version 0.1.2, **EM_REVISAO**.
- The operational templates/checklist/protocol/README/reference flow are aligned to the approved dependency decision, as updated above.
- This is a documentation consistency pass, not approval of SPEC-ESTUDOS-HNK-001 as a whole.
- No official TE/TD/FE/FE-NA study was initiated; Psalms 23 and 91 remain NOT_INICIADO for all study models.
- No biblical text was changed; no source content rights or distribution permission were granted.
- No study publication, CODEX catalog admission, preview or executable practice is authorized by this work.

The next governance step is to consolidate the current operational package for explicit owner editorial review. Any unresolved identity/version mapping or broader policy questions must remain visible rather than being inferred or silently decided.


## 10. Consolidated package submitted for owner decision — 2026-12-20

The HNK-MAV repository now contains `02_ESTUDOS/REVISAO_CONSOLIDADA_PACOTE_OPERACIONAL_TE_TD_FE_2026-12-20.md`, commit `45db2c8cfa5910b8db392e1894392ac4eb1a051e`. It records the completed template/checklist/protocol audit, aligned documents, unchanged study states and unresolved owner decisions: FE-NA metadata representation; canonical text content_id/version mapping; and the distinction between template artifact status and instantiated-study editorial status.

The production protocol was subsequently versioned as v1.0.1 and its version table/gates were corrected; latest HNK-MAV commit for that file: `1b370bf84a69580a52a8836eec9718851ef102fa`. It remains APROVADO_PELO_RESPONSAVEL and is technically published. This protocol status does not change SPEC-ESTUDOS-HNK-001 v0.1.2, which remains EM_REVISAO.

The consolidated review is **AGUARDANDO_DECISAO_DO_RESPONSAVEL**. No biblical study, text alteration, rights grant or CODEX catalog admission resulted from this work.


Protocol verification note: the version-history table formatting was corrected after read-back; the latest protocol commit is `1b370bf84a69580a52a8836eec9718851ef102fa`.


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
