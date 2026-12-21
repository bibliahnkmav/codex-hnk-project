# Sefer Yetzirah — Stage H readiness and paleographic collation gate

**Document ID:** HNK-RESEARCH-YETZIRAH-STAGE-H-READINESS-001  
**Version:** 1.0.0  
**Status:** READINESS AUDIT COMPLETED / PALEOGRAPHIC COLLATION BLOCKED  
**Authority:** CODEX-HNK  
**Parent:** SEFER-YETZIRAH-VISUAL-COLLATION-PILOT-STAGE-G-001  
**Base reviewed:** `main` at `0c15d2a5137b6a59f5688ce8770ab37cb5ee7dbd`  
**Scope:** Stage H preflight; verification of image availability, definition of admissible inputs, and execution gate for manuscript-level collation.

---

## 1. Executive result

Stage H was authorized to advance from the Stage G access pilot toward effective paleographic collation.

The current execution environment was inspected for available uploaded files. The available materials are project text documents and do not include manuscript folio images or facsimile PDFs. The repository's Stage G report also explicitly records that no manuscript image was retrieved or examined during that stage.

**Result: Stage H cannot yet perform paleographic transcription or confirm manuscript variants.** This document records the readiness audit and the exact evidence required to resume. It does not claim that paleographic collation has been performed.

Current state:

| Requirement | Result |
|---|---|
| Stage G report present on `main` | CONFIRMED |
| Current repository base inspected | CONFIRMED |
| Readable manuscript image files available in this execution | NO |
| BnF Hébreu 763 folios independently inspected | NO |
| Vat.ebr.299 folios independently inspected | NO |
| Diplomatic transcription produced | NO |
| Manuscript variants confirmed | NO |
| Effective paleographic collation | BLOCKED — SOURCE IMAGES REQUIRED |

## 2. Repository state and continuity

The repository's `main` branch was inspected before this Stage H record was prepared.

- Repository: `bibliahnkmav/codex-hnk-project`
- Base branch: `main`
- Base commit: `0c15d2a5137b6a59f5688ce8770ab37cb5ee7dbd`
- Stage G source document: `docs/research/yetzirah/SEFER-YETZIRAH-VISUAL-COLLATION-PILOT-STAGE-G-001.md`
- Stage G blob SHA recorded on the inspected tree: `7d2d82abcdae448e3ac640623639739ef06531bc`

The Stage G conclusions remain in force: catalog loci and digital access routes were identified, but image retrieval and visual inspection were not achieved. Stage H must not silently upgrade catalog metadata, published transcriptions, or editor readings into direct manuscript evidence.

## 3. Input availability audit

The files available in the current work area were checked. They comprise textual project notes and audits; no image or facsimile file for the target manuscript folios was present.

No image has therefore been used as evidence in this Stage H preflight.

The following sources remain targets, not inspected witnesses:

### 3.1 BnF Hébreu 763

- Priority locus: ff. 1v–3r, as the specifically identified *Sefer Yetsira* text locus in the catalog description.
- Broader catalogued section: ff. 1v–7r; preserve this distinct scope rather than treating it as identical to the specific text locus.
- Dunash commentary: catalogued from f. 7r onward.
- Digital routes recorded in Stage G: Biblissima, Gallica, IIIF, and the separately announced facsimile route.
- Current Stage H image status: NOT SUPPLIED / NOT INSPECTED.

### 3.2 Vatican Vat.ebr.299

- Priority locus: ff. 65r–71v.
- Digital route recorded in Stage G: DigiVatLib and its IIIF manifest.
- The Stage G report records institutional conditions restricting publication/reproduction.
- Current Stage H image status: NOT SUPPLIED / NOT INSPECTED.

### 3.3 Cambridge Genizah material

- T-S K 21.56 and associated fragments remain subject to the access limitations recorded in Stage F and Stage G.
- Catalog and FGP identifiers do not constitute possession or inspection of image files.
- Current Stage H image status: NOT SUPPLIED / NOT INSPECTED.
- This witness is not promoted to an executable collation target until legible images are lawfully accessible.

## 4. Required evidence package to unblock Stage H

For each image or facsimile supplied, record:

1. Holding institution and exact shelfmark.
2. Stable source URL or institutional delivery reference.
3. Folio number and side (recto/verso).
4. Image filename and format.
5. Pixel dimensions or scan resolution, where available.
6. Date of acquisition/access and access method.
7. Rights and permitted uses, including whether local working copies and repository publication are allowed.
8. Whether the image is a complete folio, detail crop, derivative, or composite.

A screenshot of a catalog page, a typed transcription, or a cropped text excerpt without folio provenance is not sufficient to confirm manuscript readings. If only a derivative or crop is supplied, the limitation must be recorded and the image must not be represented as a complete folio.

## 5. Stage H execution protocol

Once legible, provenance-bearing images are available, execute in this order:

1. Preserve the received original file unchanged and calculate a file checksum.
2. Create a non-destructive working copy; retain a link to the original.
3. Confirm folio orientation, side, sequence, margins, line count, and visible damage.
4. Produce a diplomatic transcription line by line, preserving orthography, abbreviations, diacritics, erasures, corrections, lacunae, and uncertain readings.
5. Mark illegible or uncertain material explicitly; do not complete it from an edition or parallel witness.
6. Produce a normalized transcription as a separate layer; never overwrite the diplomatic record.
7. Align the manuscript text by incipit and textual sequence with the relevant loci in Hayman and Bar-Asher.
8. Distinguish, for each difference, (a) visible manuscript reading, (b) editor's reading, (c) editorial emendation/supplement, (d) normalization, (e) conjecture, and (f) translation or interpretation.
9. Record every variant with folio, side, line, image reference, confidence, and reviewer note.
10. Require a second review for disputed readings before classifying a variant as confirmed.
11. Check institutional rights before storing, sharing, or publishing image reproductions.

## 6. Evidence-state rules

The following labels must remain distinct:

- **CATALOGUED:** information stated in a catalog record.
- **EDITION-ATTESTED:** reading reported by a published edition.
- **IMAGE-AVAILABLE:** a source image file is present and traceable.
- **IMAGE-INSPECTED:** the relevant manuscript image was actually examined.
- **DIPLOMATICALLY-TRANSCRIBED:** a transcription was made directly from the inspected image.
- **INDEPENDENTLY-REVIEWED:** a second review checked the reading.
- **VARIANT-CONFIRMED:** the manuscript reading and comparison have sufficient direct evidence and review.

No state automatically implies the next. In particular, CATALOGUED and EDITION-ATTESTED do not equal IMAGE-INSPECTED.

## 7. No-change declarations

This readiness audit does not:

- add or correct any manuscript reading;
- confirm any new textual variant;
- reconstruct an archetype;
- resolve the relationship between recensions;
- replace Hayman or Bar-Asher;
- alter the Sefer Yetzirah foundation or textual corpus protocol;
- alter any HNK Mandala contract, letter mapping, color, sector, petal, or layer correspondence.

The Mandala ROOT V1 contract remains untouched.

## 8. Exact unblock condition and next action

Stage H becomes executable when the user supplies readable, provenance-bearing folio images or facsimile files with sufficient rights for the intended analysis.

**Recommended first batch:**
1. BnF Hébreu 763, ff. 1v–3r.
2. Vat.ebr.299, ff. 65r–71v.

If only one witness can be supplied first, begin with BnF Hébreu 763 ff. 1v–3r and keep all conclusions witness-specific. Do not infer the reading of Vat.ebr.299 or Cambridge from it.

Until then, the correct status remains **READINESS AUDIT COMPLETED / PALEOGRAPHIC COLLATION BLOCKED**.

---

## 9. Provenance and parent records

- Stage G: `docs/research/yetzirah/SEFER-YETZIRAH-VISUAL-COLLATION-PILOT-STAGE-G-001.md`
- Stage F: `docs/research/yetzirah/SEFER-YETZIRAH-WITNESS-ACCESS-AUDIT-STAGE-F-001.md`
- Stage E: `docs/research/yetzirah/SEFER-YETZIRAH-VARIANT-MATRIX-STAGE-E-001.md`
- Stage D: `docs/research/yetzirah/SEFER-YETZIRAH-RECENSIONAL-COLLATION-STAGE-D-001.md`

**Classification:** RESEARCH / READINESS AUDIT COMPLETED / PALEOGRAPHIC COLLATION BLOCKED.  
**Authority note:** this record documents the authorized Stage H preflight only. It does not represent manuscript-level collation as completed.
