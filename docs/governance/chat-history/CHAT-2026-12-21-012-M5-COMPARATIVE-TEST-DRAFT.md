# CODEX-HNK — Registro de Conversa: Execução da M5 — Teste Comparativo Controlado

**Data:** 2026-12-21  
**Etapa:** M5 — teste comparativo controlado do modelo HNK  
**Estado:** RASCUNHO DE PESQUISA PUBLICADO; AGUARDANDO REVISÃO DO PROPRIETÁRIO  
**Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Autorização e base normativa

O proprietário respondeu **AS** na conversa anterior, autorizando o início da M5 após o encerramento da M4. A autorização foi registrada em [CHAT-011](CHAT-2026-12-21-011-M4-CLOSEOUT-AND-M5-HANDOFF.md).

Antes da execução, foram consultados:
- M2 — Taxonomia HNK V0.2;
- M3 — Critérios de Compatibilidade V0.1;
- M4 — Modelo de Registro V0.1;
- M4 — Governança do Registro V0.1;
- M4 — JSON Schema V0.1.

A M5 foi conduzida conforme os limites aprovados: pesquisa documental, histórica, conceitual e comparativa; sem execução de práticas, rituais, evocação, invocação ou comunicação mediúnica.

## 2. Corpus testado

Foram selecionados cinco objetos documentais, sem endosso ou equivalência entre tradições:
1. Cristianismo bíblico — Mateus 6:9–13, SBLGNT.
2. Sistema hermético de Franz Bardon — cosmologia do plano astral em *Initiation Into Hermetics*, Parte I, capítulo 12.
3. Magia do Caos — definição de invocação no apêndice *Liber KKK*, de *Liber Kaos*, de Peter J. Carroll.
4. Espiritismo kardecista — questão 459 de *O Livro dos Espíritos*, Allan Kardec, consultada em tradução IPEAK 2026 baseada na 17ª edição francesa (1869).
5. Umbanda histórica — artigo XXII de Leal de Souza, *Diário de Notícias*, 05/12/1932.

## 3. Artefatos publicados como rascunho

- `docs/research/m5/HNK_M5_COMPARATIVE_TEST_REPORT_V0.1_DRAFT.md`
- `docs/research/m5/records/HNK-OBJ-000001-CHRISTIAN-PRAYER.json`
- `docs/research/m5/records/HNK-OBJ-000002-BARDON-ASTRAL-PLANE.json`
- `docs/research/m5/records/HNK-OBJ-000003-CARROLL-LIBER-KKK.json`
- `docs/research/m5/records/HNK-OBJ-000004-KARDEC-SPIRITS-INFLUENCE.json`
- `docs/research/m5/records/HNK-OBJ-000005-UMBANDA-LEAL-DE-SOUZA.json`

O relatório contém descrição do corpus, classificação M2, avaliação epistêmica 3A, proposta de compatibilidade 3B, observações sobre o schema e limites de direitos/segurança.

## 4. Resultados preliminares propostos

| Objeto | Compatibilidade proposta | Limite |
|---|---|---|
| Mateus 6:9–13 | K1 | Somente a oração textual delimitada; não aprova automaticamente outras práticas. |
| Bardon — plano astral | K3 | Tensão cosmológica no objeto estudado; não classifica o sistema inteiro. |
| Carroll — invocação | K3 | Tensão conceitual e teológica; não classifica toda a Magia do Caos. |
| Kardec — questão 459 | K3 | Tensão a examinar; não classifica toda a doutrina espírita. |
| Leal de Souza — guias (1932) | K5 | Fonte histórica isolada; não permite conclusão sobre toda a Umbanda. |

Esses resultados são propostas analíticas do pesquisador e permanecem sujeitos à revisão do proprietário. Nenhum resultado autoriza aplicação prática ou incorporação institucional.

## 5. Teste do JSON Schema

Os cinco registros foram relidos do GitHub, parseados como JSON e submetidos a verificação estrutural local contra o schema V0.1, cobrindo referências principais, tipos, campos obrigatórios, enums, padrões e propriedades adicionais. Os cinco passaram nessa verificação estrutural.

**Limite:** não foi executado um validador JSON Schema 2020-12 completo. Formatos, semântica, integridade referencial integral, interoperabilidade em runtime e testes de software não foram validados.

Foi corrigida a serialização da taxonomia para representar cada código M2 como item de classificação independente, em vez de concatenar múltiplos códigos em uma string.

## 6. Achados metodológicos

- M2 comporta objetos heterogêneos sem forçar equivalência.
- M3 permite avaliação de compatibilidade separada da classificação.
- M4 registra afirmações sem transformar o relato da fonte em comprovação metafísica.
- A dimensão E da M2 é descritiva e não fechada; o schema permite dimensão E, mas ainda não especifica os campos contextuais estruturados. O relatório registra essa lacuna como proposta para eventual revisão futura, não como alteração aprovada.
- Devem ser distinguidos idioma original, edição consultada e idioma da tradução.
- Direitos de Bardon e Carroll não foram liberados; PDFs de terceiros não comprovam licença de reutilização.
- O artigo de Leal de Souza é um registro histórico situado e não representa todas as correntes da Umbanda.

## 7. Limites preservados

- M2, M3 e M4 não foram alteradas.
- A Constituição de Lucidez não foi alterada.
- Nenhuma tradição foi aprovada ou incorporada.
- Nenhuma prática ou ritual foi executado ou autorizado.
- Bíblia HNK-MAV permanece independente e somente leitura; HNK-KODE mantém sua autoridade própria.
- Não houve teste de runtime, integração ou software.
- O relatório e os cinco registros estão em estado de rascunho de pesquisa, aguardando revisão do proprietário.

## 8. Fontes consultadas

- SBLGNT, Mateus 6:9–13: https://www.biblegateway.com/passage/?search=Matthew+6%3A9-13&version=SBLGNT
- Franz Bardon, *Initiation Into Hermetics*: https://www.rexresearch1.com/Books/BardonInitiationHermetics.pdf
- Peter J. Carroll, *Liber Kaos*: https://libraryofagartha.com/Occultism/Magian%20Jewish%20Occultism/Other%20Left%20Hand%20Path/Peter%20Carrol/Peter-Carroll-Liber-Kaos-1-eBook-PDF.pdf
- Allan Kardec, *O Livro dos Espíritos*, tradução IPEAK 2026: https://admgc.ipeak.net/site/upload/midia/pdf/livro_dos_espiritos_-_traducao_do_ipeak_2026.pdf
- Leal de Souza, *Diário de Notícias*, 05/12/1932: https://hemeroteca-pdf.bn.gov.br/093718/per093718_1932_B00892.pdf
- Editora Aruanda, dados bibliográficos da obra de Leal de Souza (edição moderna): https://editoraaruanda.com.br/audiolivros/o-espiritismo-a-magia-e-as-sete-linhas-de-umbanda-leal-de-souza-daniel-szafran-aruanda/

## 9. Próxima decisão

O proprietário deve revisar o relatório M5 e os cinco registros. Até aprovação explícita, permanecem rascunhos; eventuais mudanças normativas no schema exigem proposta versionada e aprovação própria.
