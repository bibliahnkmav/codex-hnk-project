# HNK Biblical Source and Translation Boundary V1

**Status:** OWNER-DECIDED RELATIONSHIP / INTEGRATION CONTRACT
**Decision date:** 2026-12-20
**Decision authority:** Project owner
**Maintained in:** CODEX-HNK
**Scope:** HNK-wide biblical source identity, authority boundaries and translation traceability

## 1. Governing decision

The approved biblical text of **Bíblia HNK-MAV is the official biblical source text of HNK**. The biblical-language translation developed in HNK-KODE is derived from that approved HNK-MAV source.

This relationship is binding across HNK projects. It does not transfer HNK-MAV's editorial authority to CODEX-HNK or HNK-KODE.

## 2. Source authority

### 2.1 Bíblia HNK-MAV — Biblical Source Canon

- HNK-MAV is the authoritative source repository and editorial authority for its Christian Bible.
- Its approved biblical text is the official biblical source text for HNK.
- HNK-MAV controls its source wording, textual decisions, editorial method, versioning and approval.
- HNK-MAV's Christian editorial scope remains independent. CODEX-HNK does not govern or silently amend its biblical text.
- The source identity must be precise: repository, path or canonical reference, version/revision, and content identity (such as commit/blob or checksum when available).

### 2.2 CODEX-HNK — HNK registry and integration governance

- CODEX-HNK registers and references the official HNK-MAV biblical source in HNK's knowledge, governance and practice architecture.
- CODEX-HNK governs its own integration contracts, metadata, provenance and consumer-facing references.
- CODEX-HNK does not acquire editorial authority over HNK-MAV by registering, consuming or integrating its text.
- CODEX-HNK must not present an unapproved draft, stale copy or derived rendering as the current HNK-MAV source.

### 2.3 HNK-KODE — Biblical Language Translation

- HNK-KODE owns the linguistic and computational work of its language domain.
- Its biblical-language text is a **derived translation** from the approved HNK-MAV source, not a replacement or independent source canon.
- Each translated unit must be traceable to the exact source identity and version used.
- Translation review may record ambiguity, alternatives, linguistic questions or proposed source corrections. It may not silently alter the HNK-MAV source.
- A source-text amendment is decided and published only through HNK-MAV's editorial governance. A translation amendment is governed by HNK-KODE, with source traceability retained.

## 3. Translation fidelity requirements

The translation process must preserve, to the extent supported by the source and the target language:

- meaning and semantic relationships;
- literary, historical, cultural and immediate context;
- theological content and distinctions;
- promises, warnings, commands and qualifications;
- depth, emphasis and spiritual force;
- ambiguity where the source itself is ambiguous, rather than silently resolving it.

A translation note or alternative rendering must distinguish source text, translation decision, interpretation and application. It must not present an interpretive expansion as if it were explicitly present in the source.

## 4. Minimum provenance for every translated unit

A translation record must identify, directly or through a stable manifest:

1. source project: Bíblia HNK-MAV;
2. source reference: book, chapter, verse or other canonical unit;
3. exact source version/revision and immutable content identity;
4. target HNK-KODE language and translation version;
5. translation status (draft, reviewed, approved, superseded);
6. translator/reviewer or responsible process where available;
7. notes for material ambiguity, variants or unresolved questions.

If the exact source identity cannot be established, the translation must be marked **SOURCE VERSION UNVERIFIED** and must not be represented as a verified derivative of the current approved source.

## 5. Rights and distribution are separate gates

This authority relationship does not itself grant permission to copy, store, publish, distribute or sublicense HNK-MAV content in CODEX-HNK, HNK-KODE or any other repository or product.

Before reproducing source text beyond permitted references/metadata, the relevant project must verify applicable ownership, license, permission, attribution and distribution conditions. Editorial authority, source identity and copyright permission are separate questions.

## 6. Change-control rules

- HNK-MAV source changes: HNK-MAV editorial approval and source-version update.
- CODEX-HNK integration metadata/contracts: CODEX-HNK governance and versioning.
- HNK-KODE translation changes: HNK-KODE language governance, preserving exact source linkage.
- Cross-project changes: update references and compatibility metadata; never silently rewrite another project's canonical source.
- Historical translation records must remain recoverable when the source or translation is superseded.

## 7. Non-goals and prohibited inferences

This contract does not:
- give CODEX-HNK editorial control over HNK-MAV;
- make HNK-MAV an optional or merely illustrative biblical reference;
- allow HNK-KODE to redefine the HNK-MAV source;
- establish copying or redistribution rights;
- certify that a translation has already been implemented, reviewed or published.

## 8. Relationship summary

`HNK-MAV approved biblical text` → `official HNK biblical source` → `HNK-KODE derived biblical-language translation`

CODEX-HNK registers, governs integration and preserves provenance across this relationship without taking over HNK-MAV's editorial authority.
