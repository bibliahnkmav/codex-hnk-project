# HNK-MAV source audit for HNK Practice — V0

- **Status:** audit record / proposal; not an editorial approval and not a content release.
- **Audit date:** 2026-12-18.
- **Source repository:** [bibliahnkmav/biblia-hnk-mav](https://github.com/bibliahnkmav/biblia-hnk-mav)
- **Inspected source tree:** `main` at `b1e5ad0628447c79c4c06d39f0c884be2106cafe`.
- **Purpose:** identify whether existing HNK-MAV material can safely supply the first biblical practice in CODEX HNK Practice.

## 1. Source authority and editorial controls

The HNK-MAV repository identifies itself as the official, public, versioned source for the Bible HNK-MAV project. It states that the Bible and studies must remain usable independently of an application, that fidelity to text/context/meaning precedes application, and that the Teológico-Espiritual study grounds the Terapêutico-Devocional and Focado para Espiritualidade models.

The repository also explicitly warns that file presence does not imply editorial approval. Each item must declare its status, version, origin and approval evidence. Its status policy says only a version in `APROVADO` may feed official publication; `PUBLICADO` records actual release. A Git merge, migration or technical audit is not editorial or theological approval.

The conceptual data model separates:
- `content_id`: permanent identity of an editorial unit;
- `version`: specific editorial revision;
- `status`: status of that version;
- `legacy_id`: historical identifier retained for traceability;
- `content_type`: editorial nature (TB, NE, CB, ATE, EA, MP, REF, GUIA, etc.);
- `study_model`: one of `TEOLOGICO_ESPIRITUAL`, `TERAPEUTICO_DEVOCIONAL`, `FOCADO_ESPIRITUALIDADE`.

These distinctions must be retained by CODEX. Do not infer approval from a file name, folder, commit or PR merge.

## 2. Audited pilot passages

### Psalm 23

Relevant source records:
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/TEXTO_HNK_MAV_APROVADO_HISTORICO.md`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/NOTA_DE_STATUS_DA_CONSOLIDACAO.md`
- `04_FONTES_E_PESQUISA/02_FONTES_ORIGINAIS/ESTUDO_BASE_HISTORICO_SALMO_23.md)

Findings:
- A historical HNK-MAV text is explicitly labeled as editorially approved in the historical record.
- The repository separately states that a full comparative audit against original sources remains pending.
- The historical study-base is not the final set of the three official study models; it requires review and reorganization.
- The status note calls for verse-by-verse comparison and preservation of discrepancies rather than silent replacement.

**HNK Practice disposition:** best candidate for the first biblical content package because it has a historically approved text record, but it is **not release-ready** for the three-model biblical journey. Do not silently promote the historical study to the three final models. Require confirmation of the current approved text/version, source comparison, three separately identified study models, explicit approval evidence and permission for CODEX consumption.

### Psalm 91

Relevant source records:
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/NOTA_DE_STATUS_DA_CONSOLIDACAO.md`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/STATUS_E_AUDITORIA.md`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/TEXTO_HNK_MAV_EM_DESENVOLVIMENTO.md`

Findings:
- The complete passage and study are explicitly not approved for publication.
- Verses 1–8 have individual editorial approvals recorded; verses 9–16 remain pending.
- The repository requires review of protection language so that it does not promise immunity from suffering, illness, violence or crisis.
- The existing study material is historical and requires review for a general audience and restructuring into the official models.

**HNK Practice disposition:** not eligible as a complete passage. Individual approved verses must not be assembled into an apparently approved whole. A future verse-scoped practice would require a separate editorial decision and complete contextual safeguards.

## 3. Official study-model requirements

The HNK-MAV repository defines three distinct models:
1. **Teológico-Espiritual (TE):** textual, linguistic, historical, literary and theological foundation; states what the text says, does not say and cannot support.
2. **Terapêutico-Devocional (TD):** individual reading, spiritual reflection and application; derives from TE; no diagnosis, cure promise or replacement of treatment.
3. **Focado para Espiritualidade (FE):** concise support for a preacher/leader, for a talk of up to 20 minutes; derives from TE.

The production flow is sources/research → TE → textual review/adaptation under the governing editorial policy → TD → FE → cross-review → formal approval → Banco Mestre record → synchronized publication.

For this CODEX integration, a biblical passage must not be presented as a complete HNK-MAV practice package until the text and the three models are independently identified, versioned, approved and linked. Approval of the biblical text does not automatically approve any study; approval of a study does not change the biblical text.

## 4. Rights and distribution gate

The inspected GitHub repository metadata reports no declared license. This audit therefore does not establish a license permitting CODEX to copy, bundle, transform or redistribute the Bible text or studies.

Before shipping source content in CODEX, record an explicit rights/permission decision from the authorized HNK-MAV rights holder or project authority. Until then:
- keep the HNK-MAV repository as the source of truth;
- store only source references and non-substitutive metadata in CODEX;
- do not copy full Bible text or study bodies into CODEX fixtures, bundles or generated assets;
- do not assume that public visibility means permission to redistribute.

## 5. Recommendation

1. Use **Psalm 23** as the first candidate, not as an already approved executable practice.
2. Open/complete the editorial work in the HNK-MAV source repository: verify the current text and sources, produce/reconcile TE, then TD and FE, and record each approval.
3. Obtain explicit permission and a stable version/commit reference for CODEX consumption.
4. Only then create an executable catalog entry and map it to the Day-independent `QuestRuntimeDefinition`.
5. Until all gates pass, keep the Portal's catalog in preparation and use only neutral engineering fixtures for runtime tests.

## 6. Scope and limitations

This was a static source/repository audit through GitHub file/tree APIs. It did not execute HNK-MAV editorial review, independently verify Hebrew/Greek source readings, inspect private/off-repository materials, confirm rights ownership, or approve any content. It did not change the HNK-MAV repository.
