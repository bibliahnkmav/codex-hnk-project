# SEFER YETZIRAH — LIVRO 2 PAGE-COORDINATE AND VISUAL EVIDENCE AUDIT
## Stage XXVI — 001

**Status:** direct inspection of supplied scan; page-coordinate reconciliation pending  
**Repository:** CODEX-HNK  
**Base:** `main` at `c1cd9e3535fb5c9c3658711ed80000123a1ded3f`  
**Source file:** supplied `sefer-yetzirah-Livro2.pdf`  
**PDF metadata:** 66 pages; scanned image document; no reliable embedded text layer.

---

## 1. Why this audit is necessary

Prior research notes refer to a wording “sete letras simples” on “p. 58” and contrast it with “Sete duplas” on p. 2. Before textual comparison, the page coordinate must be unambiguous: a PDF page index, a printed page number, and a spread number are not interchangeable.

This stage directly inspected the supplied scan and found a concrete pagination warning:

- PDF page 2 displays printed pages **2–3**.
- PDF page 58 displays printed pages **114–115**.

Therefore, **PDF page 58 is not printed page 58**. The reference “p. 58” from the prior notes cannot be safely mapped to PDF page 58. It may refer to a printed page, an internal section/page marker, or another pagination convention; this stage does not assume which.

## 2. Direct visual observation: PDF page 2

The rendered scan of PDF page 2 shows printed page 2 on the left. Item 5 visibly reads:

> “Sete duplas; bgdkfrt. Correspondem à sete extremidades sendo que seis delas: alto e baixo, Leste e Oeste, Norte e Sul; ...” (4.3)

This is a direct visual observation of the supplied HNK Livro 2 scan. It establishes the wording present on printed page 2. It does not establish the ancient reading independently of the cited source text.

The page also lists other selected excerpts and references, but this stage does not interpret them as a critical apparatus.

## 3. Direct visual observation: PDF page 58

The rendered scan of PDF page 58 shows printed pages **114–115**. The visible material concerns a “esfera com 231 padrões”, the four Kabbalistic worlds, and a verse 5.2 caption involving the letter kuf. It does **not** display the disputed phrase “sete letras simples”.

This is a direct confirmation that citing “PDF page 58” as the location of the phrase would be incorrect.

## 4. OCR and text-layer limitations

The PDF metadata identifies a 66-page scanned image document. A plain text extraction produces no usable searchable body text. A preliminary OCR pass was attempted but did not complete across all 66 pages in the available execution window. The partial OCR detected “Sete duplas” on PDF page 2 and other references to “duplas” and “simples” in early pages; this partial OCR is a discovery aid only.

No exhaustive OCR index is claimed. No claim is made that the phrase “sete letras simples” is absent from the entire PDF.

## 5. Required reconciliation before collation

The next audit must locate the exact phrase by visual page inspection or a complete, quality-controlled OCR index, then record all coordinate systems:

| Field | Required value |
|---|---|
| PDF page index | 1-based PDF page number |
| Printed page | Number visibly printed on the page |
| Spread | Left/right page numbers where two pages appear in one scan |
| Section/item | Heading, verse, paragraph, table, or caption |
| Exact wording | Verbatim transcription, with punctuation |
| Image evidence | Page image inspected and legibility status |

The phrase “sete letras simples” must be transcribed in its full paragraph, with adjacent context and any heading, footnote, illustration, or source citation. Only then can it be compared with the printed page 2 statement.

## 6. Current findings

### Established

1. The supplied PDF contains 66 scanned pages and no reliable embedded text layer.
2. PDF page 2 visibly contains “Sete duplas; bgdkfrt” on printed page 2.
3. PDF page 58 visibly contains printed pages 114–115, not printed page 58.
4. The earlier shorthand “p. 58” is insufficiently specified to identify the disputed passage.
5. No editorial correction is made.

### Not established

- The exact PDF page containing “sete letras simples”.
- Whether “p. 58” refers to printed pagination, PDF index, or another source pagination.
- The full paragraph and immediate context of the disputed phrase.
- The immediate source or translation chain behind that phrase.
- Whether the discrepancy is a typographical error, source reading, translation choice, paraphrase, or HNK-authored interpretation.

## 7. Editorial safeguards

This stage does not authorize changes to Livro 2, Livro 1, Mandala ROOT, HNK-KODE, or HNK-MAV canonical text. It does not declare “sete duplas” to be the final editorial correction solely because that wording appears on printed page 2 or in the Bar-Asher passage already documented in earlier stages.

The next textual decision must be grounded in the exact page image, full context, and source provenance. Keep the current wording intact until that chain is established.

## 8. Source and artifact record

- Source: supplied `sefer-yetzirah-Livro2.pdf`.
- SHA-256 (previously recorded in project working notes): `dba1e6ba7719bc19c5da19d36ca047f82aaa90bf31173597109f6cfe29009aa0`.
- PDF page count: 66.
- Directly inspected images in this stage: PDF pages 2 and 58.
- Printed page coordinates visible: 2–3 on PDF page 2; 114–115 on PDF page 58.

**Editorial status:** HOLD — disputed phrase location and source provenance must be resolved before collation or correction.
