# Inventário de fonte — Bíblia HNK-MAV para integração modular no CODEX-HNK

- **Data da captura:** 2026-12-21
- **Repositório-fonte:** `bibliahnkmav/biblia-hnk-mav`
- **Branch:** `main`
- **Commit consultado:** `29c8ed7e97a867b9de629f0c161ffe212577a059`
- **Árvore consultada:** `29c8ed7e97a867b9de629f0c161ffe212577a059`
- **Status:** INVENTÁRIO INICIAL; classificação de conteúdo e seleção de importação em andamento.
- **Regra:** somente leitura no repositório-fonte.

## 1. Escopo observado

A árvore recursiva consultada contém **160 caminhos**, sendo **135 arquivos (blobs)** e **25 diretórios**. O inventário identifica, entre outros, os seguintes agrupamentos:

| Área de origem | Materiais identificados | Uso potencial no CODEX-HNK |
|---|---|---|
| `00_GOVERNANCA/` | Banco Mestre, decisões, princípios editoriais, plano mestre, políticas de status/versões, proveniência e pacote de orientação GPT | Referência de governança de fonte externa, autoria, aprovação, versionamento e proveniência |
| `01_BANCO_MESTRE/` | Textos aprovados e históricos de Salmos 23 e 91, notas de consolidação e auditorias | Corpus de referência textual, com status editorial e fonte preservados |
| `02_ESTUDOS/` | Especificação TE/TD/FE, protocolo de produção, checklist e templates TE, TD, FE e FE-NA | Modelo metodológico para representar estudos e seus vínculos de dependência |
| `04_FONTES_E_PESQUISA/` | Inventários, auditorias, transcrições, fontes originais, documentos reconciliados, minutas e modelos históricos | Proveniência documental, evidência de pesquisa, rastreabilidade e histórico editorial |
| `05_BANCO_MESTRE/` | Esquema conceitual e documentação do modelo de dados | Referência para metadados, identidade de conteúdo e organização de corpus |
| `docs/pesquisa/A_GRACA_SALVADORA/` | Pesquisa lexical e contextual em hebraico, aramaico e grego, matrizes, inventários e auditorias | Referência de pesquisa linguística e bíblica, sujeita à verificação de fontes, status e escopo |

## 2. Amostras de documentos examinados diretamente

- `00_GOVERNANCA/PRINCIPIOS_EDITORIAIS_CONSOLIDADOS.md` — declara-se documento derivado de diretrizes do Banco Mestre; reforça fidelidade ao significado, explicação sem empobrecimento, linguagem brasileira contemporânea e necessidade de aprovação individual.
  - Blob SHA: `f8d021854f34349544d8d08f9b065e8df399add0`
- `02_ESTUDOS/ESPECIFICACAO_OPERACIONAL_TE_TD_FE.md` — especificação operacional aprovada em 2026-12-20; define TE → TD → FE oficial, com FE-NA opcional e estados de produção independentes.
  - Blob SHA: `435d3e128aff17f148a4536379ec3f35747c2d1a`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/TEXTO_HNK_MAV_APROVADO.md` — texto do Salmo 23 identificado como aprovado.
  - Blob SHA: `c9b1b769083ae90c1beec254459ab00751ac59f0`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/TEXTO_HNK_MAV_APROVADO.md` — texto integral do Salmo 91, com aprovação editorial individual registrada para os versículos 1–16.
  - Blob SHA: `5ec89ff30fd5d288e4cf16f987e370c938ac3e6c`

A leitura desses documentos não equivale à revisão integral dos 135 arquivos nem autoriza inferir que todos os demais conteúdos estejam aprovados.

## 3. Classificação preliminar obrigatória

Cada arquivo será classificado, no mínimo, em uma das categorias:
- **Normativo aprovado:** decisão ou especificação com aprovação explícita identificável.
- **Texto canônico aprovado:** texto bíblico com status de aprovação individual documentado.
- **Pesquisa/estudo:** material investigativo; não equivale a cânone ou estudo oficial concluído.
- **Histórico/proveniência:** registro preservado para rastreabilidade, não instrução atual automática.
- **Minuta/em revisão:** não aprovado; não incorporar como regra ou conteúdo final.
- **Fonte externa/terceiros:** exige avaliação de direitos, edição e atribuição.
- **Desenvolvimento/pendente:** estado incompleto ou não confirmado.

## 4. Primeiros candidatos a mapeamento modular

1. Governança e proveniência de fontes externas — usar princípios de rastreabilidade, sem transferir autoridade editorial para o CODEX.
2. Metodologia de estudos TE/TD/FE — mapear como metodologia externa documentada, preservando a sequência e os estados da fonte.
3. Corpus de textos bíblicos aprovados — registrar identidade e referência dos textos aprovados sem alterar sua redação.
4. Pesquisa lexical e contextual — mapear por unidade temática, com referências a documentos e estados de validação.
5. Histórico e auditorias — preservar como histórico, sem tratar conteúdo exploratório como decisão vigente.

## 5. Pendências antes da cópia/adaptação

- Examinar os 135 arquivos e registrar classificação, status, blob SHA e relevância.
- Conferir README, CHANGELOG, políticas de direitos e arquivos de contribuição do repositório-fonte.
- Confirmar direitos/licenças de materiais de terceiros e traduções citadas antes de reproduzir trechos extensos.
- Distinguir textos HNK-MAV próprios de fontes bíblicas, traduções, citações e material de terceiros.
- Identificar os materiais necessários ao CODEX sem duplicar todo o Banco Mestre.
- Definir destino modular e política de atualização por comparação de commits.

## 6. Regra de atualização

Este inventário é uma fotografia da branch `main` no commit indicado. Qualquer sincronização futura deverá registrar novo commit SHA, comparar alterações e classificar cada mudança. Nenhuma atualização automática do conteúdo copiado é permitida.

## 7. Direitos e condições de reprodução identificados

A consulta ao README, CHANGELOG e CONTRIBUTING confirmou que:
- o README exige verificação de direitos/licenças para materiais de terceiros;
- o CONTRIBUTING proíbe publicar integralmente material de terceiros sem autorização ou licença compatível;
- o repositório não declara uma licença pública nos metadados do GitHub consultados (`license: null`);
- a decisão de aprovação da especificação TE/TD/FE, DEC-2026-12-20-006, declara expressamente que não concede direitos de reprodução/distribuição ao CODEX-HNK, ao Portal ou a terceiros.

**Consequência operacional:** a autorização do proprietário para integração modular permite consultar e estruturar referências, metadados, proveniência e análises próprias. Antes de copiar integralmente textos bíblicos, estudos ou materiais de terceiros para o CODEX, é necessário resolver explicitamente a autorização de reprodução e os direitos de cada componente. Até essa verificação, preferir referências versionadas ao repositório-fonte e resumos originais não substitutivos, com atribuição.

## 8. Documentos de governança consultados adicionalmente

- `README.md` — fonte oficial versionada; presença de arquivo não significa aprovação editorial.
- `CONTRIBUTING.md` — fluxo de revisão e regras de direitos/fontes.
- `CHANGELOG.md` — histórico de alterações e estados editoriais; não equivale a aprovação de cada conteúdo.
- `00_GOVERNANCA/DECISOES/DEC-2026-12-19-003-OBRIGATORIEDADE-TE-TD-FE-POR-PASSAGEM.md` — obrigatoriedade da arquitetura TE/TD/FE.
- `00_GOVERNANCA/DECISOES/DEC-2026-12-20-006-APROVACAO-ESPECIFICACAO-OPERACIONAL-TE-TD-FE.md` — aprovação da especificação 0.1.2 e ressalva explícita sobre direitos de reprodução/distribuição.

## 9. Verificação de HEAD posterior à captura

Na verificação final desta sessão, a branch `main` do repositório-fonte já apontava para o commit `3d5057f0f47c3117a6ea7b8373b169665346d2bb`, posterior ao commit de captura `29c8ed7e97a867b9de629f0c161ffe212577a059`. A diferença observada é uma atualização de `docs/pesquisa/A_GRACA_SALVADORA/INDICE_LEXICAL_ARAMAICO_BIBLICO_GRACA_SALVADORA.md` (auditoria de Esdras 7:14).

O inventário permanece corretamente vinculado ao commit de captura original; não foi reescrito para simular uma captura do novo HEAD. A atualização posterior é uma mudança no repositório-fonte observada durante a sessão e não foi executada pelo CODEX-HNK. Para uma próxima sincronização, comparar o commit `29c8ed7e97a867b9de629f0c161ffe212577a059` com `3d5057f0f47c3117a6ea7b8373b169665346d2bb` e registrar a nova fotografia separadamente.

## 10. Catálogo classificatório individual

Foi criado `docs/sources/biblia-hnk-mav/FILE_CLASSIFICATION_CATALOG_2026-12-21.md`, com uma linha para cada um dos 135 arquivos, caminho original, blob SHA, tamanho, classe funcional e estado preliminar. A classificação usa metadados e localização; não afirma leitura integral dos 135 documentos nem validação substantiva de cada afirmação. Status de aprovação continua dependente de evidência explícita no documento e nas decisões.

## 11. Nova atualização observada na fonte durante a catalogação

Na verificação final, a branch `main` avançou novamente para `caa686a29247df96aa75c6d23ce148cb0e64698d`. O commit altera somente `docs/pesquisa/A_GRACA_SALVADORA/INDICE_LEXICAL_ARAMAICO_BIBLICO_GRACA_SALVADORA.md`, registrando auditoria de Esdras 7:15. O catálogo classificatório permanece uma fotografia fiel do commit `3d5057f0f47c3117a6ea7b8373b169665346d2bb`; essa mudança posterior deve entrar em uma revisão incremental de proveniência, não ser inserida retroativamente na fotografia anterior. Nenhuma alteração foi feita no repositório-fonte.

## 12. Leitura substantiva — primeira rodada

Foi realizada leitura direta de:
- princípios editoriais consolidados;
- política de status, aprovação e versões;
- quadro de status dos documentos;
- DEC-2026-12-19-003, DEC-2026-12-20-004, DEC-2026-12-20-005 e DEC-2026-12-20-006;
- especificação operacional TE/TD/FE v0.1.2 e templates TE, TD, FE e FE-NA;
- textos aprovados e notas de status/consolidação dos Salmos 23 e 91;
- README e CONTRIBUTING.

O relatório substantivo está em `SUBSTANTIVE_SOURCE_REVIEW_2026-12-21.md`. Principais confirmações: a cadeia normativa é TE → TD → FE oficial; FE-NA é modalidade contextual opcional; templates não são estudos instanciados; Salmos 23 e 91 têm textos aprovados, mas TE/TD/FE oficiais NÃO_INICIADOS; materiais históricos não podem ser promovidos automaticamente; direitos de terceiros continuam bloqueando reprodução não autorizada. Esta rodada não equivale à leitura integral dos 135 arquivos.

## 13. Leitura substantiva — segunda rodada

Foram lidos diretamente o Guia Mestre GPT e Histórico v1.0.2, Banco Mestre Central — Fonte Histórica v0.1.0, Plano Mestre v0.1.0, Protocolo de Produção v1.0.1, Checklist de Produção/Revisão/Aprovação e Revisão Consolidada do Pacote Operacional. O relatório complementar está em `SUBSTANTIVE_GOVERNANCE_AND_PROCESS_REVIEW_2026-12-21.md`. A leitura identificou conflito temporal no Plano Mestre: sua seção 11 ainda descreve TE do Salmo 23 como EM_REVISAO, enquanto a retificação posterior, o quadro de status e DEC-2026-12-20-006 mantêm TE/TD/FE como NÃO_INICIADOS. Também identificou a seção 13 do Banco Mestre Central antigo como superada quanto à localização do texto integral aprovado do Salmo 23. Ambos devem ser tratados como registros históricos; o CODEX não editará a fonte. SRC-006 e o Banco Mestre integral que o incorpora permanecem restritos. Nenhuma alteração foi feita no repositório-fonte.

## 14. Leitura substantiva — terceira e quarta rodadas

A terceira rodada examinou as auditorias históricas dos Salmos 23 e 91, incluindo o inventário de comentários/notas do Salmo 23 e os registros de recuperação/status do Salmo 91. O relatório está em `SUBSTANTIVE_PSALMS_23_91_AUDIT_REVIEW_2026-12-21.md`. Confirmou que não há comentários de rodapé independentes concluídos para o Salmo 23; as extensões explicativas já presentes no texto não devem ser duplicadas automaticamente. Os estudos históricos permanecem fontes, não TE/TD/FE oficiais. A quarta rodada examinou o protocolo textual e os índices lexicais hebraico, grego e aramaico, além do registro de fontes digitais; o relatório está em `SUBSTANTIVE_LEXICAL_RESEARCH_REVIEW_2026-12-21.md`. Os índices hebraico e grego permanecem em triagem de referências candidatas; o aramaico contém extração piloto com conferência parcial e pendências. Nenhum deles é dicionário ou concordância auditada. Direitos/licenças dos corpora digitais exigem avaliação específica, inclusive restrições não comerciais. Nenhuma escrita foi feita na fonte.

## 15. Leitura substantiva — quinta rodada

Foram lidas as transcrições do PDD atualizado de 15/12/2026 e do Documento Mestre de Estudos v1.0, além do estudo-base histórico do Salmo 23. O relatório está em `SUBSTANTIVE_HISTORICAL_DOCUMENTS_REVIEW_2026-12-21.md`. O PDD é referência histórica aprovada, mas sua vigência consolidada permanece em revisão; o Documento Mestre v1.0 é metodologia histórica aprovada em seu escopo original e focada especialmente em recuperação; o estudo-base do Salmo 23 é manuscrito expositivo histórico, não TE/TD/FE oficial. Afirmações terapêuticas/científicas e referências a NA exigem validação independente. Nenhuma alteração foi feita na fonte.

## 16. Leitura substantiva — sexta rodada: fontes SRC e reconciliações

Foram lidos SRC-001, SRC-005, SRC-008, cópias reconciliadas SRC-005/SRC-008 e auditorias de fechamento/integridade/estrutura SRC-001 a SRC-010. Relatório: `SUBSTANTIVE_SOURCE_TRANSCRIPTS_REVIEW_2026-12-21.md`. SRC-001 é estudo histórico, não TE; SRC-005 é manuscrito de palestra, não FE oficial; SRC-008 é discussão histórica, não aprovação isolada; SRC-006 permanece restrito; SRC-003 e SRC-007 têm transcrições com limites de equivalência; Banco Mestre histórico não foi migrado integralmente. SRC-002, SRC-004, SRC-009 e SRC-010 ainda não foram lidos integralmente nesta rodada. Nenhuma escrita na fonte.

## 17. Leitura substantiva — sétima rodada

Foram lidos integralmente SRC-002, SRC-004, SRC-009 e SRC-010. O relatório está em `SUBSTANTIVE_SRC_002_004_009_010_REVIEW_2026-12-21.md`. SRC-002 é planejamento histórico de mensagem de até 20 minutos; a regra atual de FE está formalizada em DEC-005/especificação. SRC-004 é proposta histórica de integração Bíblia/NA/terapia; a hierarquia posterior prevalece. SRC-009 e SRC-010 são propostas históricas sobre acessibilidade e familiaridade bíblica; não substituem texto canônico nem decisões controladas. Com esta rodada, SRC-001 a SRC-010 possuem classificação substantiva inicial, exceto a leitura contextual integral do SRC-006, que permanece restrito. Nenhuma escrita na fonte.

## 18. Leitura substantiva — oitava rodada

Foram lidos DEC-001, DEC-002, política de backup/continuidade, STATUS_DOS_DOCUMENTOS, README do Banco Mestre, esquema conceitual e README do modelo de dados e complemento de quadros do Documento Mestre v1.0. Relatório: `SUBSTANTIVE_GOVERNANCE_DATA_MODEL_REVIEW_2026-12-21.md`. Foram confirmadas a autoridade do GitHub como fonte oficial, Markdown como formato canônico, a distinção entre passagem/conteúdo/tipo/modelo/versão/status e a cadeia TE→TD→FE. O modelo de dados é conceitual, não implementação. Foi identificada divergência temporal: STATUS_DOS_DOCUMENTOS ainda registra a especificação TE/TD/FE v0.1.1 EM_REVISAO, enquanto DEC-006 e revisão posterior aprovam v0.1.2. Nenhuma alteração foi feita na fonte.

## 19. Leitura substantiva — nona rodada

Foram lidos PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0 (todos minutas EM_REVISAO), além do fluxo e modelos históricos TE/TD/FE. Relatório: `SUBSTANTIVE_DRAFTS_AND_HISTORICAL_MODELS_REVIEW_2026-12-21.md`. As minutas não são normas aprovadas; a especificação operacional v0.1.2 e DEC-006 prevalecem para o fluxo TE→TD→FE oficial/FE-NA. Os modelos históricos são compatíveis em linhas gerais, mas os templates atuais são a referência operacional. Nenhuma escrita na fonte.

## 20. Leitura substantiva — décima rodada

Foram lidos o Histórico de Desenvolvimento, Plano de Pesquisa Preliminar, Inventário Bíblico Mestre Fase 1 e auditorias preliminares dos lotes lexicais 1 e 2 da pesquisa “A Graça Salvadora”. Relatório: `SUBSTANTIVE_SOTERIOLOGY_RESEARCH_REVIEW_2026-12-21.md`. A tese permanece hipótese; inventários e auditorias são preliminares e não validam todas as ocorrências; o histórico é reconstruído, não transcrição literal integral. A pesquisa pode ser referenciada como módulo de pesquisa governada, sem promoção a doutrina ou estudo oficial. Nenhuma escrita na fonte.

## 21. Leitura substantiva — décima primeira rodada

Foram lidos os inventários lexicais/temáticos Fase 2 lotes 1 e 2, conferências iniciais hebraicas, conferência OSHB v2.2 das referências candidatas de נֶפֶשׁ/רוּחַ/לֵב/לֵבָב e caderno de quatro passagens-chave (Gn 2:7; Ez 36:26–27; Rm 12:1–2; 1Ts 5:23). Relatório: `SUBSTANTIVE_LEXICAL_OCCURRENCE_VERIFICATION_REVIEW_2026-12-21.md`. A conferência OSHB confirma ocorrências específicas, não os índices completos; versificação dos Salmos e colação crítica permanecem pendentes. O caderno não é TE oficial nem antropologia sistemática. O relatório lexical anterior recebeu adendo de precisão. Nenhuma escrita na fonte.

## 22. Atualização da fonte — HEAD 84350a3b (Esdras 7:16–19)

Na verificação de 21/12/2026, a branch `main` da Bíblia HNK-MAV avançou do HEAD anteriormente registrado `caa686a29247df96aa75c6d23ce148cb0e64698d` para `84350a3b19ee9d7d256ed1eb5686d84127c3a83a` (**10 commits**). O diff contém dois arquivos modificados: `EXTRACAO_LEXICAL_ARAMEU_BIBLICO_PILOTO_DANIEL_ESDRAS.md` (adições de auditorias Esdras 7:16–19 e síntese 7:12–19) e `INDICE_LEXICAL_ARAMAICO_BIBLICO_GRACA_SALVADORA.md` (atualizações correspondentes). O relatório está em `SUBSTANTIVE_ARAMAIC_EZRA_7_16_19_REVIEW_2026-12-21.md`. As linhas 7:16–19 foram conferidas no navegador CAL; verbetes individuais CAL, gramática independente, BHS/BHQ, LXX crítica e Peshitta permanecem pendentes. O catálogo classificatório continua uma fotografia do commit `3d5057f...`; não foi reescrito retroativamente. Nenhuma escrita foi feita no repositório-fonte.

## 23. Leitura substantiva — décima terceira rodada

Foram lidos princípios editoriais consolidados, política de status/versionamento e backup, decisões DEC-2026-12-18-001/002, DEC-2026-12-19-003 e DEC-2026-12-20-004/005/006, especificação operacional TE/TD/FE v0.1.2, status dos documentos, textos canônicos aprovados dos Salmos 23 e 91, histórico do Salmo 23 e auditoria histórica do Salmo 91. Relatório: `SUBSTANTIVE_GOVERNANCE_AND_PSALMS_23_91_REVIEW_2026-12-21.md`. Confirma-se: Salmo 23 e Salmo 91 têm texto aprovado, mas TE/TD/FE e FE-NA permanecem NÃO_INICIADOS; especificação operacional está APROVADA, mas não inicia estudos nem concede direitos de reprodução ao CODEX/Portal. Nenhuma escrita na fonte.

## 24. Leitura substantiva — décima quarta rodada

Foram lidos os quatro templates (TE, TD, FE, FE-NA), checklist, protocolo de produção v1.0.1, revisão consolidada do pacote, README de estudos, README do Banco Mestre e esquema conceitual. Relatório: `SUBSTANTIVE_TEMPLATES_AND_SCHEMA_REVIEW_2026-12-21.md`. A arquitetura é coerente com TE → TD → FE oficial e FE-NA contextual. Foram identificadas inconsistências na fonte: README ainda marca especificação v0.1.2 como EM_REVISAO, embora DEC-2026-12-20-006 a aprove; o corpo do TEMPLATE_TE rotula “Status: RASCUNHO” apesar de front matter `status: TEMPLATE`; revisão consolidada diz que README foi alinhado, mas o README atual não reflete isso. Nenhuma escrita na fonte.

## 25. Atualização da fonte — HEAD 65359d58 (Esdras 7:20–24)

Após o snapshot anterior, a fonte avançou três commits de `84350a3b19ee9d7d256ed1eb5686d84127c3a83a` para `65359d58fdd5e4f6233c54ab3a5ce21adb7dd59d`. Dois arquivos foram modificados: o piloto aramaico e o índice lexical aramaico, com nova auditoria de Esdras 7:20–24. Relatório: `SUBSTANTIVE_ARAMAIC_EZRA_7_20_24_REVIEW_2026-12-21.md`. A transcrição é de trabalho; CAL individual, Cook/Rosenthal, BHS/BHQ, LXX crítica e Peshitta permanecem pendentes. Pesquisa não é TE oficial. Nenhuma escrita na fonte.

## 26. Atualização da fonte — HEAD ebf18c56 (Esdras 7:25–26)

A fonte avançou dois commits de `65359d58fdd5e4f6233c54ab3a5ce21adb7dd59d` para `ebf18c5649818c041069682e9943c055e413b8cf`. O piloto aramaico e o índice lexical receberam auditoria de Esdras 7:25–26, encerrando a unidade do rescrito 7:12–26 no estudo atual. Relatório: `SUBSTANTIVE_ARAMAIC_EZRA_7_25_26_REVIEW_2026-12-21.md`. Permanecem pendentes colação BHS/BHQ, análise crítica LXX/1 Esdras, CAL, Cook/Rosenthal e Peshitta. Pesquisa não é TE oficial. Nenhuma escrita na fonte.

## 27. Atualização da fonte — HEAD f716339b (síntese de Esdras 7:12–26)

A fonte avançou dois commits de `ebf18c5649818c041069682e9943c055e413b8cf` para `f716339ba22e9b01c0da817e9baea3031412f816`. O piloto aramaico e o índice lexical receberam síntese literária, administrativa, lexical e histórico-teológica do rescrito 7:12–26. Relatório: `SUBSTANTIVE_ARAMAIC_EZRA_7_12_26_SYNTHESIS_REVIEW_2026-12-21.md`. A síntese distingue a voz do rescrito (7:12–26) da interpretação narrativa de Ezra (7:27–28); as pendências críticas e históricas permanecem abertas. Não é TE oficial. Nenhuma escrita na fonte.

## 28. Leitura substantiva — décima nona rodada

Foram lidas as cinco matrizes contextuais hebraicas do OSHB/WLC v2.2: Gênesis, Torá, históricos, poéticos/sapienciais e proféticos, para H5315 נֶפֶשׁ, H7307 רוּחַ, H3820 לֵב e H3824 לֵבָב. Relatório: `SUBSTANTIVE_HEBREW_CONTEXT_MATRICES_REVIEW_2026-12-21.md`. Extrações de tokens/referências são automatizadas; classificações são preliminares, sem colação crítica ou auditoria morfológica completa. Daniel aramaico, LXX e Peshitta permanecem trilhas separadas. Não é TE oficial nem decisão antropológica. Nenhuma escrita na fonte.

## 29. Leitura substantiva — vigésima rodada

Foram lidos protocolo de base textual/índices linguísticos e registro de fontes digitais, incluindo limites do CAL, BHSA, OSHB/WLC, MorphGNT/SBLGNT, Rahlfs LXX Morphology, WHM e Mova/Elamur. Relatório: `SUBSTANTIVE_TEXTUAL_PROTOCOL_AND_CORPUS_RIGHTS_REVIEW_2026-12-21.md`. A pesquisa exige separação de corpora e status por ocorrência; licenças variam por texto e camada de anotação. BHSA CC BY-NC, MorphGNT EULA/CC BY-SA, OSHB CC BY 4.0; outras fontes exigem verificação. Nenhuma escrita na fonte.

## 30. Leitura substantiva — vigésima primeira rodada

Foram auditados os índices lexicais hebraico e grego. Relatório: `SUBSTANTIVE_HEBREW_GREEK_INDEX_AUDIT_2026-12-21.md`. O índice hebraico mantém corretamente referências candidatas em status LOCALIZADA, sem certificação individual. No índice grego, a seção NT inclui referências do AT em πνεῦμα (a separar como paralelos/candidatas LXX), e a família ἀνακαίνωσις/ἀνακαινόω aparece duplicada com transliteração corrompida “anak aí nōsis”. Correções recomendadas à fonte; nenhuma escrita realizada.

## 31. Leitura substantiva — vigésima segunda rodada

Foram lidos os modelos de referência TE, TD e FE e o fluxo oficial de produção. Relatório: `SUBSTANTIVE_STUDY_REFERENCE_MODELS_REVIEW_2026-12-21.md`. Os modelos sintéticos e o fluxo estão alinhados à especificação v0.1.2 e à cadeia TE → TD → FE oficial; FE-NA é modalidade contextual adicional. Nenhum conflito substantivo foi identificado. Nenhum estudo foi iniciado e nenhuma escrita na fonte.

## 32. Leitura substantiva — vigésima terceira rodada

Foram lidas as minutas PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0. Relatório: `SUBSTANTIVE_GOVERNANCE_DRAFTS_REVIEW_2026-12-21.md`. As três permanecem EM_REVISAO; versões históricas aprovadas continuam válidas em seus escopos. As minutas são coerentes entre si e com TE/TD/FE v0.1.2; não promovê-las a norma aprovada. Nenhuma escrita na fonte.

## 33. Leitura substantiva — vigésima quarta rodada

Foram lidas as fontes históricas SRC-002, SRC-004, SRC-005, SRC-008, SRC-009 e SRC-010. SRC-006 não foi lido por permanecer restrito. Relatório: `SUBSTANTIVE_HISTORICAL_SOURCES_SRC002_004_005_008_010_REVIEW_2026-12-21.md`. SRC-002 alinha-se ao limite FE de 20 min; SRC-004 é proposta histórica subordinada à hierarquia posterior; SRC-005 é manuscrito antigo, não FE oficial, com afirmações técnicas sem bibliografia a revisar; SRC-008/009/010 alimentam princípios do PDD 2.0 em revisão, sem aprovar redações específicas. Nenhuma escrita na fonte.

## 34. Leitura substantiva — vigésima quinta rodada

Foram lidas as transcrições Markdown do PDD aprovado de 15/12/2026, Documento Mestre 1.0 e quadros complementares. Relatório: `SUBSTANTIVE_HISTORICAL_PDD_DM1_REVIEW_2026-12-21.md`. PDD e DM1 são fontes históricas aprovadas em seus escopos; DM1 não contém a arquitetura posterior TE/TD/FE obrigatória, formalizada em DEC-003 e especificação v0.1.2. PDD 2.0 e DM2.0 permanecem EM_REVISAO. DOCX não foi reaberto nesta rodada; hashes/cotejos estão nos relatórios da fonte. Nenhuma escrita na fonte.

## 35. Leitura substantiva — vigésima sexta rodada

Foi lido o Banco Mestre Central 0.1.0, datado de 18/12/2026, status BASE INICIAL EM CONSOLIDAÇÃO. Relatório: `SUBSTANTIVE_MASTER_REGISTER_HISTORICAL_REVIEW_2026-12-21.md`. É referência histórica de arquitetura/proveniência, não estado atual; a nota antiga de que Salmo 23 não tinha texto integral aprovado foi superada pelo arquivo aprovado posterior. A taxonomia TB/NE/CB/ATE/EA/MP/REF/GUIA não deve ser mapeada automaticamente para o modelo atual TE/TD/FE. Nenhuma escrita na fonte.

## 36. Leitura substantiva — vigésima sétima rodada

Foram lidas Política de Status e Versões, Política de Backup e Continuidade, Plano Mestre v0.1.0, Status dos Documentos e Registro de Migração dos canônicos. Relatório: `SUBSTANTIVE_GOVERNANCE_STATUS_BACKUP_REVIEW_2026-12-21.md`. Achados: Status_Documentos ainda marca especificação v0.1.1 EM_REVISAO apesar da DEC-006 aprovar v0.1.2; Plano Mestre seção 11 contradiz atualização posterior que retificou TE dos Salmos como NÃO_INICIADO; política TEMPLATE confirma front matter TEMPLATE e instrução de instância RASCUNHO. Correções recomendadas à fonte, sem escrita.

## 37. Leitura substantiva — vigésima oitava rodada

Foram auditados Guia Mestre GPT, Guia Operacional GPT, README do pacote e Pacote Completo, comparando-os com especificação v0.1.2 e DEC-2026-12-20-006. Relatório: `SUBSTANTIVE_GPT_GUIDES_AND_PACKAGE_AUDIT_2026-12-21.md`. Achados: Guia Mestre cabeçalho 1.0.2 versus histórico 1.0.3; Guia Mestre e Guia Operacional preservam trechos em que FE deriva diretamente de TE, contradizendo cadeia aprovada TE→TD→FE; pacote consolidado permanece 0.1.1 e embute spec 0.1.1 EM_REVISAO, embora spec standalone 0.1.2 esteja APROVADA. Pacote GPT continua EM_REVISAO e precisa ser regenerado. Nenhuma escrita na fonte.

## 38. Registro consolidado de remediação

Os achados das rodadas 14, 21, 27 e 28 foram consolidados em `docs/audits/HNK_MAV_SOURCE_DOCUMENT_REMEDIATION_REGISTER_2026-12-21.md`. O registro lista correções recomendadas na fonte para: status v0.1.2; cadeia TE→TD→FE; versões e pacote GPT; README/Plano Mestre/TEMPLATE_TE; índice grego e corpora. É recomendação, não correção aplicada. Nenhuma escrita na fonte.

## 39. Atualização da fonte — HEAD 25de5d46 (auditoria crítica Esdras 7:12–26)

A fonte avançou dois commits de `f716339ba22e9b01c0da817e9baea3031412f816` para `25de5d461c4d089c0dda08e3cebf410c45a4c31f`. O piloto aramaico e o índice lexical receberam auditoria crítica consolidada de Esdras 7:12–26. Relatório: `SUBSTANTIVE_ARAMAIC_CRITICAL_AUDIT_EZRA_7_12_26_REVIEW_2026-12-21.md`. Texto digital CAL conferido, mas verbetes individuais não abriram; TM/LXX em 7:25, sanção de 7:26, Peshitta siríaca e autenticidade permanecem questões abertas. Nenhuma escrita na fonte.


## 40. Atualização da fonte — HEAD a0b0192f (crítica textual de Esdras 7:25–26)

A branch `main` da Bíblia HNK-MAV avançou dois commits após `25de5d461c4d089c0dda08e3cebf410c45a4c31f`, chegando a `a0b0192f504a5da4f03f987db4730a80e8a288f7`. Foram modificados somente o piloto aramaico e o índice lexical aramaico, com acréscimo da rodada complementar de crítica textual e avaliação gramatical de Esdras 7:25–26. A revisão substantiva do CODEX está em `SUBSTANTIVE_ARAMAIC_EZRA_7_25_26_UPDATE_REVIEW_2026-12-21.md`.

A atualização fortalece a distinção entre ketiv/qere e variantes de versões, separa a leitura da LXX de Esdras daquela de 1 Esdras e mantém em aberto a segunda sanção de 7:26. A conferência direta do artigo de Knoppers identificou uma possível duplicação/atribuição indevida da nota 24 às formas de 7:25: a nota aparece associada a `דיינין` na expressão “to act as judges”; a afirmação adicional sobre `לֶהֱוֹן דָּאנִין` requer verificação independente no aparato. Cook/Rosenthal foram verificados apenas bibliograficamente, não em suas páginas gramaticais. CAL lema a lema, aparatos críticos e Peshitta permanecem pendentes.

O relatório foi registrado no CODEX-HNK, commit `63449948afb91f5635b7696d91e9417065be636e`. Esta atualização não altera retroativamente o snapshot classificatório original nem o inventário inicial. Nenhuma escrita foi feita no repositório-fonte da Bíblia HNK-MAV.


## 41. Atualização da fonte — HEAD cc119c63 (acesso a gramáticas, aparatos e Peshitta)

A fonte avançou dois commits após `a0b0192f504a5da4f03f987db4730a80e8a288f7`, chegando a `cc119c63e4b81da41cbad5490e0ed780f1a1e60f`. O piloto aramaico recebeu a seção 30, documentando tentativas de acesso a Cook, Rosenthal, BHS/BHQ, CAL e Peshitta; o índice lexical recebeu síntese correspondente. A revisão substantiva do CODEX está em `SUBSTANTIVE_PESHITTA_PROVENANCE_AND_ACCESS_REVIEW_EZRA_7_25_26_2026-12-21.md`.

Achado adicional: Syriaca.org identifica o Electronic Peshitta Text de Ezra como baseado em Milan, Ambrosian Library B.21 Inf. Isso especifica a proveniência do registro eletrônico de Ezra, mas não demonstra automaticamente que a transcrição de Apostolic Codex reproduza exatamente essa edição. A leitura siríaca reportada para Esdras 7:26 permanece provisória, pois o trecho e sua cadeia editorial não foram confirmados independentemente. ETCBC e GEDSH reforçam que o texto-base não deve ser usado isoladamente do aparato. Cook/Rosenthal, BHS/BHQ e CAL individual continuam sem consulta direta suficiente. A segunda sanção permanece indeterminada.

Relatório registrado no CODEX-HNK, commit `187d79fc5b944d8832d26ef2d3e05bcd005baf56`. Nenhuma escrita foi feita no repositório-fonte da Bíblia HNK-MAV.


## 42. Leitura substantiva — vigésima oitava rodada: conferência textual eletrônica da Peshitta em Esdras 7:26

A rodada consultou diretamente os arquivos `plain/0.1/Ezra.txt`, `plain/0.2/Ezra.txt` e `source/0.2/Ezra` do ETCBC/Peshitta, além da documentação de proveniência/licença. A sequência siríaca correspondente a `ܠܚܝ̈ܐ` está presente nas duas versões eletrônicas e no arquivo WIT de origem 0.2; a glosa lexical básica “vida” é sustentada por léxicos/glossários siríacos. A forma é semanticamente inesperada como sanção autônoma e seu sentido contextual não foi resolvido. As diferenças entre ETCBC 0.1 e 0.2 em outras palavras de 7:26 são diferenças entre versões de dados/transcrições, não variantes manuscritas demonstradas.

A documentação ETCBC declara OCR de edição impressa, conversão para Text-Fabric e ausência do aparato crítico no repositório. Syriaca.org identifica o Electronic Peshitta Text de Ezra como baseado em Milan, Ambrosian Library B.21 Inf.; contudo, não houve colação paleográfica direta do fólio de 7:26 nem acesso ao aparato de Esdras no Brill Peshitta Online. O relatório está em `SUBSTANTIVE_PESHITTA_EZRA_7_26_ETCBC_TEXTUAL_CHECK_2026-12-21.md`, commit `22cda13741c2d5d825859f2f058456a3fbbf69da`. A segunda sanção do aramaico massorético continua indeterminada. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.


## 43. Atualização da fonte — HEAD c0e1c4ba (rotas de consulta bibliográfica e institucional)

A Bíblia HNK-MAV avançou três commits após o HEAD `cc119c63e4b81da41cbad5490e0ed780f1a1e60f`, chegando a `c0e1c4ba467d0828f00bdf150cf6be3b6cacf908`. As atualizações registraram rotas de acesso a Cook, Rosenthal, BHQ 20 e Peshitta Online, e consultas aos catálogos USP/DEDALUS, UNICAMP/ACERVUS e Biblioteca do Arquivo Nacional. Não foram confirmados exemplares locais específicos; ausência de resultado indexado não prova inexistência em catálogos autenticados. Nenhuma alteração canônica.

## 44. Leitura substantiva — vigésima nona rodada: rota manuscrita de Esdras 7:26 no B.21 Inf.

Foi confirmada na ficha Syriaca.org de Ezra (Peshitta version) a proveniência declarada do Electronic Peshitta Text: Milan, Ambrosian Library B.21 Inf. Identificou-se a edição fotolitográfica de Ceriani (1876–1883), a reedição fac-similar Gorgias Press (2013, ISBN 978-1-61143-114-8) e um localizador secundário que lista Ezra na p. 573 da edição Ceriani. A Biblioteca Ambrosiana informa que sua Digital Library oferece acesso público e gratuito e usa IIIF; porém, não foi localizado nesta rodada o identificador IIIF do fólio de Esdras 7:26.

A documentação ETCBC declara 15 de 17 volumes Leiden publicados e que, para os dois volumes ainda sem edição, o portal oferece o texto do Codex Ambrosianus. A bibliografia pública da série consultada não identifica fascículo específico publicado para Ezra/Nehemiah canônico; referências a 4 Ezra e 1(3) Ezra não devem ser confundidas com o livro canônico. O relatório registra que não foi possível abrir o fac-símile nem conferir paleograficamente a leitura, portanto a forma `ܠܚܝ̈ܐ` continua confirmada apenas na transcrição eletrônica, não ainda na imagem do manuscrito. Relatório: `SUBSTANTIVE_MANUSCRIPT_ROUTE_AMBROSIANUS_EZRA_7_26_2026-12-21.md`, commit `f4f5ec6be3be9013fa8250f6235c190546bd1626`. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.


## 45. Leitura substantiva — trigésima rodada: correção da cobertura Leiden para Ezra canônico

Foi identificada e corrigida a conclusão bibliográfica da 29ª rodada: existe edição crítica impressa para Ezra e Nehemiah canônicos, *The Old Testament in Syriac according to the Peshitta Version*, Part IV, Fascicle 4, preparado por M. Albert e A. Penna, Brill, 2013, ISBN 978-90-04-18430-5. A ficha institucional BOSEB-IFEB e registros bibliográficos independentes confirmam título, conteúdo e publicação. A edição IV.4 não deve ser confundida com os fascículos de 4 Ezra ou 1(3) Ezra. A disponibilidade de seu aparato no Brill Peshitta Online permanece uma questão separada, pendente de consulta direta.

A Gorgias Press confirma que sua edição fac-similar reproduz Ceriani e mantém a paginação da edição original; o índice Gorgias localiza Ezra na p. 130 da reedição, enquanto o sumário secundário da edição original aponta p. 573. Os arquivos do Internet Archive e da BYU não foram abertos nesta sessão. Portanto, não houve inspeção visual, mapeamento para fólio/face/coluna ou confirmação paleográfica de `ܠܚܝ̈ܐ`. A leitura permanece confirmada apenas na transcrição eletrônica ETCBC, com proveniência declarada B.21 Inf. Relatório: `SUBSTANTIVE_LEIDEN_FASCICLE_IV4_AND_MANUSCRIPT_ACCESS_EZRA_7_26_2026-12-21.md`, commit `9cda2eac8d690c8e8da4e7884d85d27525b9b951`. Nenhuma escrita foi feita na fonte Bíblia HNK-MAV.


## 46. Leitura substantiva — trigésima primeira rodada: acesso ao fascículo Leiden IV.4 e alternativas digitais

Foi localizado o portal oficial Peshitta Online da Brill (https://scholarlyeditions.brill.com/peso/) e sua navegação “Search and Browse”, redirecionando à biblioteca digital CTS. A página institucional informa que a edição apresenta evidências dos manuscritos antigos conhecidos e introduções aos livros. O conteúdo interno não foi renderizado nesta sessão; não foi possível navegar até Ezra canônico nem consultar Esdras 7:26 ou seu aparato. A existência do portal está confirmada, mas a acessibilidade do aparato específico permanece não verificada.

Foram examinadas as alternativas Fontes e Sedra. Fontes lista 3 Esdras (1 Esdras) e 4 Ezra, mas não Ezra canônico. Sedra lista a edição Peshitta OT de 1987 e porções ETCBC; seus sumários consultados não mostram Ezra/Nehemiah canônicos. Essas rotas não substituem o fascículo IV.4. O catálogo Hekima confirma um registro para o ISBN 9789004184305 fora do Brasil; a busca pública desta rodada não confirmou exemplar em biblioteca brasileira. Nenhuma nova leitura textual ou paleográfica de Esdras 7:26 foi obtida. Relatório: `SUBSTANTIVE_LEIDEN_IV4_ACCESS_AND_DIGITAL_ALTERNATIVES_EZRA_7_26_2026-12-21.md`, commit `95705ddc244b8ff60982274aeefb6b1db944e8da`. Nenhuma escrita foi feita na fonte Bíblia HNK-MAV.

## 47. Leitura substantiva — trigésima segunda rodada: Brill Peshitta Online e fac-símile Ceriani

A página oficial Brill Peshitta Online foi confirmada; sua documentação institucional descreve a edição acadêmica do Peshitta Institute/IOSOT. A documentação ETCBC explica a arquitetura CTS/TEI e afirma que a edição eletrônica inclui leituras variantes, recomendando consulta ao aparato publicado para pesquisa filológica. O acesso à interface interna, porém, não foi obtido nesta sessão; Ezra canônico, Esdras 7:26 e seu aparato não foram abertos. Não inferir ausência do livro ou do aparato.

A página oficial Gorgias Press foi aberta e confirma a reedição fac-similar de Ceriani baseada no Codex Ambrosianus 7a1, com paginação preservada. O índice da editora localiza Ezra na p. 130 da reedição. A imagem da página não foi visualizada; fólio, face, coluna e linha não foram mapeados. A sequência siríaca investigada não recebeu confirmação paleográfica. Nenhuma nova evidência textual foi obtida e a segunda sanção de Esdras 7:26 permanece indeterminada. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_BRILL_PORTAL_AND_CERIANI_FACSIMILE_ACCESS_REVIEW_EZRA_7_26_2026-12-21.md`. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.
## 48. Leitura substantiva — trigésima terceira rodada: identificador alternativo Ceriani/Internet Archive

Foi localizado o identificador alternativo `CerianiTranslatioSyraPescittoVeterisTestamentiExCodiceAmbrosiano_201312`, citado por referência especializada de crítica textual como MS 7a1 usado no Leiden Peshitta Project. Outra referência acadêmica aponta para uma rota de visualização de página do mesmo item. As tentativas de abrir página, metadados, download e visualização não foram concluídas nesta sessão; não foi obtida imagem ou arquivo. A falha de acesso não prova indisponibilidade do item.

A Gorgias Press confirma a reedição fac-similar de Ceriani, ISBN 978-1-61143-114-8, e localiza Ezra na página 130 de sua paginação editorial. A página não foi visualizada, portanto não houve mapeamento para fólio/face/coluna/linha. A página institucional Brill Peshitta Online foi novamente confirmada, mas a interface CTS, Ezra 7:26 e seu aparato não foram acessados. Nenhuma evidência textual ou paleográfica nova; a segunda sanção permanece indeterminada. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_IA_ALTERNATE_CERIANI_IDENTIFIER_AND_BRILL_ACCESS_REVIEW_EZRA_7_26_2026-12-21.md`. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.

## 49. Leitura substantiva — trigésima quarta rodada: acesso IIIF Ambrosiana, Ceriani e Leiden IV.4

A página institucional da Biblioteca Ambrosiana confirma que sua Biblioteca Digital oferece consulta pública e gratuita e utiliza IIIF; a página de recursos online alerta que a catalogação digital ainda está em andamento. Referência especializada em recursos siríacos identifica B.21 inf. e B.21 inf. bis como manuscritos da coleção digital que contêm o Antigo Testamento na Peshitta. Contudo, a rota pública exigiu JavaScript/verificação e não permitiu consultar o catálogo, obter manifest IIIF ou localizar o fólio de Esdras 7:26. O identificador alternativo do Internet Archive (`_201312`) também não abriu nem forneceu metadados nesta sessão. A Gorgias confirma bibliograficamente o fac-símile de Codex Ambrosianus 7a1; Ezra p. 130 da reedição continua sem inspeção visual. O fascículo Leiden IV.4, ISBN 978-90-04-18430-5, está bibliograficamente confirmado, mas o texto/aparato de Ezra 7:26 não foi consultado. Relatório: `SUBSTANTIVE_AMBROSIANA_IIIF_AND_CERIANI_ACCESS_REVIEW_EZRA_7_26_2026-12-21.md`. Nenhuma evidência textual ou paleográfica nova; `ܠܚܝ̈ܐ` permanece confirmada somente na transcrição eletrônica ETCBC e a segunda sanção continua indeterminada. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.

## 50. Leitura substantiva — trigésima quinta rodada: catálogo Ambrosiana e natureza metodológica da edição Leiden

A referência Mnamon fornece a rota direta do catálogo Ambrosiana com filtro de idioma siríaco (`https://ambrosiana.comperio.it/biblioteca-digitale/search/lst?facets-lang=syr`) e confirma que os fac-símiles de B.21 inf. e B.21 inf. bis, com textos do Antigo Testamento na Peshitta, estão disponíveis em alta resolução via IIIF. A abertura direta da rota nesta sessão retornou página de verificação/JavaScript e não entregou registros, identificadores de objeto, manifest IIIF ou imagens. GEDSH confirma a identificação B.21 inf. = 7a1 e qualifica a edição Leiden: texto-base geralmente 7a1 com emendas e aparato de variantes; não deve ser tratada como reconstrução crítica estrita, e seu texto principal não deve ser usado isoladamente do aparato. O fascículo IV.4 está bibliograficamente confirmado, mas o aparato de Ezra 7:26 não foi consultado. Nenhuma evidência textual/paleográfica nova: `ܠܚܝ̈ܐ` segue confirmada apenas na transcrição ETCBC, e a segunda sanção permanece indeterminada. Relatório: `SUBSTANTIVE_AMBROSIANA_CATALOG_AND_LEIDEN_METHOD_REVIEW_EZRA_7_26_2026-12-21.md`. Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.


## 51. Leitura substantiva — trigésima sexta rodada: localização de Ezra–Nehemiah no segundo volume Ambrosianus

A revisão de fontes codicológicas distinguiu materialmente os dois volumes hoje catalogados como B.21 inf. e B.21 bis inf. O estudo de Liv Ingeborg Lied lista a ordem dos livros por volume: 4 Ezra está em B.21 inf., enquanto Ezra–Nehemiah está em B.21 bis inf. O estudo de Philip Michael Forness também trata o início de Ezra canônico (Ezra 1:1) separadamente de 4 Ezra e confirma a sequência dos livros no códice. Assim, a referência anterior ao Electronic Peshitta Text de Ezra como “B.21 Inf.” precisa ser qualificada: pode ser uma designação abreviada do códice/coleção, mas não localiza com precisão o livro canônico no primeiro volume. Para a inspeção material de Ezra 7:26, o alvo correto é B.21 bis inf., o segundo volume.

Lied registra localizadores de imagens digitais de B21inf e B21bis-inf, inclusive a imagem 213 do segundo volume, relacionada ao paratexto que o identifica como “segundo volume” do livro de Ezra. Esses endereços não são, porém, a imagem de Ezra 7:26. A Biblioteca Ambrosiana e Mnamon confirmam o acesso digital público/IIIF em alta resolução aos volumes, mas nesta rodada não foi obtido manifest IIIF, identificador do objeto, imagem do versículo ou fólio/face/coluna/linhas. O portal do catálogo e os endereços antigos de imagens não foram visualizados nesta sessão.

A documentação ETCBC confirma que o portal eletrônico Brill foi concebido para incluir texto principal e variantes do aparato dos fascículos publicados; recomenda-se consultar o aparato impresso para estudos filológicos. A página institucional Brill confirma a edição acadêmica e seus testemunhos, mas Ezra 7:26 e o aparato IV.4 não foram consultados nesta rodada. Nenhuma nova evidência textual ou paleográfica foi obtida. A sequência ܠܚܝ̈ܐ permanece confirmada apenas na transcrição ETCBC anteriormente consultada; a segunda sanção permanece indeterminada.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_AMBROSIANUS_SECOND_VOLUME_EZRA_7_26_LOCATION_REVIEW_2026-12-21.md`. Commit de criação do relatório: `094589027b086b674a1ebbcf9bdd1fe57ccea39f`. Fontes principais: https://viewer.content-select.com/viewer/media/get/37519 ; https://www.academia.edu/8007130/Narrating_History_Through_the_Bible_in_Late_Antiquity_A_Reading_Community_for_the_Syriac_Peshitta_Old_Testament_Manuscript_in_Milan_Ambrosian_Library_B_21_inf_Full_Text_ ; https://etcbc.nl/bible/the-brill-peshitta-portal-project/ ; https://scholarlyeditions.brill.com/peso/ . Nenhum texto canônico foi alterado e nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.


## 52. Leitura substantiva — trigésima sétima rodada: localizadores codicológicos e rota institucional para Ezra 7:26

O estudo publicado de Liv Ingeborg Lied, *Invisible Manuscripts* (2021), confirma a divisão do Codex Ambrosianus entre B.21 inf. e B.21 bis inf. e a posição de Ezra–Nehemiah no segundo volume. A versão preliminar aberta do estudo de Lied fornece localizadores mais específicos: 4 Ezra termina em f. 276v; Ezra–Nehemiah começa em f. 277r, com o título “segundo discurso do mesmo Ezra”; o título final do conjunto aparece em f. 286v. Esses dados oferecem a faixa física do livro, mas não identificam o fólio de Esdras 7:26. O livro publicado também cita a imagem digital 213 de B21bis-inf para o paratexto “Of the Same Ezra, the Second Volume”; essa imagem é do título/paratítulo, não uma imagem comprovada do versículo.

A ficha Syriaca.org de Ezra (Peshitta version) descreve o Electronic Peshitta Text como baseado em “Milan, Ambrosian Library B. 21. Inf.”. Essa formulação bibliográfica foi preservada como está, mas não deve ser usada para negar a distinção codicológica: Ezra–Nehemiah está no segundo volume B.21 bis inf. A referência Syriaca é uma descrição abreviada de proveniência e não um localizador de fólio.

A página oficial da Biblioteca Ambrosiana indica direzione.biblioteca@ambrosiana.it para informações sobre o acervo e modos de consulta. O endereço foi identificado como rota institucional para solicitar o identificador do objeto digital, manifest IIIF, sequência de imagens e fólio de Ezra 7:26; nenhuma mensagem foi enviada. Uma página auxiliar de Peshitta exibe o texto de Ezra 7:26, mas sem cadeia de proveniência independente visível; não foi tratada como novo testemunho manuscrito ou colação.

Nenhuma imagem de Ezra 7:26 foi inspecionada; manifest IIIF e fólio do versículo não foram obtidos; aparato Leiden IV.4 não foi consultado; `ܠܚܝ̈ܐ` segue sem confirmação paleográfica; a segunda sanção permanece indeterminada. Relatório ampliado: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_AMBROSIANUS_SECOND_VOLUME_EZRA_7_26_LOCATION_REVIEW_2026-12-21.md`. Commit do complemento/relatório: `f85f2fde8acab3a5deb6964f3242d84161e7f1c4`. Fontes: https://viewer.content-select.com/viewer/media/get/37519 ; https://www.academia.edu/24876268/2_Baruch_and_the_Syriac_Codex_Ambrosianus_Draft_Version_ ; https://syriaca.org/work/15 ; https://www.ambrosiana.it/en/info/contacts/ . Nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.


## 53. Leitura substantiva — 38ª rodada: acesso ao segundo volume Ambrosianus e à edição eletrônica Brill

A monografia publicada de Liv Ingeborg Lied confirma Ezra–Nehemiah em B.21 bis inf. e descreve a sequência de livros entre Ben Sira e Ezra–Nehemiah nos fólios 233v–286v. A imagem digital 213 é citada como testemunho do paratexto “segundo volume” de Ezra, não como imagem de Esdras 7:26.

A Biblioteca Ambrosiana confirma institucionalmente que sua Biblioteca Digital é pública, gratuita e baseada em IIIF; sua página de recursos informa que a catalogação do acervo ainda está em andamento. A tentativa de abrir o catálogo nesta rodada retornou “JavaScript required / Checking your browser”, sem fornecer ficha do objeto, identificador, manifest IIIF ou sequência de imagens. A falha de acesso não demonstra indisponibilidade do manuscrito.

A FAQ da Brill explica os métodos de autenticação da plataforma (acesso institucional, login individual ou código) e as opções de exportação do conteúdo exibido no leitor, incluindo texto simples e TEI XML. Isso esclarece o procedimento de acesso, mas não comprova que o conteúdo de Ezra 7:26 ou o aparato IV.4 tenha sido consultado. O fascículo impresso IV.4 permanece bibliograficamente confirmado.

Nenhuma imagem de Esdras 7:26 foi obtida; fólio/face/coluna/linhas não determinados; manifest IIIF específico não obtido; texto principal e aparato Leiden IV.4 não consultados. A sequência **ܠܚܝ̈ܐ** permanece confirmada somente na transcrição ETCBC anteriormente consultada, sem confirmação paleográfica. A segunda sanção permanece indeterminada.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_38TH_ROUND_AMBROSIANA_BRILL_ACCESS_EZRA_7_26_2026-12-21.md`. Commit do relatório: `283429b15d7806ce7ac62004531290acb10e0a09`. Fontes: https://viewer.content-select.com/viewer/media/get/37519 ; https://www.ambrosiana.it/en/discover/masterpieces/the-digital-library/ ; https://www.ambrosiana.it/en/discover/online-resources/ ; https://scholarlyeditions.brill.com/peso/ ; https://scholarlyeditions.brill.com/faq/ ; https://scholarlyeditions.brill.com/howto/ . Nenhum texto canônico foi alterado e nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.

## 54. Leitura substantiva — 39ª rodada: pedido de imagens à Ambrosiana e acesso à edição Leiden IV.4

A página oficial de contatos confirma **direzione.biblioteca@ambrosiana.it** como canal para informações sobre os fundos e as modalidades de consulta. Foi localizado o formulário oficial de reprodução fotográfica da Ambrosiana, que exige cota e indicação clara de fólios/páginas, além de dados de resolução, finalidade e requerente. Como o fólio de Ezra 7:26 ainda não foi determinado, o procedimento correto é solicitar primeiro à Direção da Biblioteca o registro catalográfico, identificador/manifest IIIF, sequência de imagens e fólio/face do versículo; somente depois solicitar reprodução com referência precisa.

A monografia publicada de Liv Ingeborg Lied cita imagens do segundo volume B21bis-inf, incluindo 009, 014, 176, 177, 213 e 319, para elementos diferentes do códice. A imagem 213 é relacionada ao paratexto “Of the Same Ezra, the Second Volume”. Esses números são índices de imagens no visualizador, não números de fólio, e nenhum foi identificado como imagem de Ezra 7:26. O estudo preliminar localiza Ezra–Nehemiah entre f. 277r e f. 286v, mas não localiza o capítulo 7, versículo 26.

A FAQ geral da Brill informa que o conteúdo adquirido é indicado por ícone de acesso integral e que o acesso institucional depende das assinaturas e configurações de cada organização, com autenticação por IP ou login institucional. Isso não confirma acesso do usuário à Peshitta Online ou ao fascículo IV.4. O fascículo IV.4 permanece bibliograficamente confirmado (Brill, 2013, ISBN 9789004184305); o texto principal e o aparato de Ezra 7:26 não foram consultados.

Nenhuma imagem do versículo foi obtida; fólio/face/coluna/linhas não determinados; manifest IIIF específico não obtido; ܠܚܝ̈ܐ permanece sem confirmação paleográfica; segunda sanção indeterminada. Nenhuma mensagem foi enviada à Ambrosiana e nenhuma reprodução foi solicitada.

Relatório: docs/sources/biblia-hnk-mav/SUBSTANTIVE_39TH_ROUND_AMBROSIANA_IMAGE_REQUEST_AND_LEIDEN_ACCESS_2026-12-21.md. Commit do relatório: 5a37643947ae3bc1a8f8a22d6984da3a95af3330. Fontes: https://www.ambrosiana.it/en/info/contacts/ ; https://www.ambrosiana.it/en/discover/masterpieces/image-requests/photo-reproduction-request/ ; https://viewer.content-select.com/viewer/media/get/37519 ; https://www.academia.edu/24876268/2_Baruch_and_the_Syriac_Codex_Ambrosianus_Draft_Version_ ; https://scholarlyeditions.brill.com/peso/ ; https://brill.com/page/resources_faq ; https://syriaca.org/cbss/59WDZ8UT . Nenhum texto canônico foi alterado e nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.

## 55. Leitura substantiva — quadragésima rodada: consulta técnica Ambrosiana e acesso bibliotecário ao Leiden IV.4

A 40ª rodada preparou minutas de consulta, sem enviá-las, à Biblioteca Ambrosiana e à Bibliothèque Jean de Vernon/BOSEB-IFEB. Para a Ambrosiana, a solicitação técnica identifica corretamente o alvo codicológico como B.21 bis inf. e pede forma catalográfica integral, identificador persistente do objeto digital, manifest IIIF, sequência de imagens de Ezra–Nehemiah e localização precisa de Esdras 7:26 por fólio, face, coluna e linhas. Não se atribuiu fólio presumido. O formulário de reprodução fotográfica não foi preenchido, pois exige fólio/página exatos; primeiro é necessário obter a localização e as condições de consulta. A Biblioteca Ambrosiana confirma acesso digital público e gratuito via IIIF, mas informa que a catalogação online está em andamento. Nenhum manifest específico foi obtido.

Foi localizado um registro de aquisição da Bibliothèque Jean de Vernon — BOSEB/IFEB, lista de abril–maio de 2024, que inclui *The Old Testament in Syriac*, Part IV, Fascicle 4, Ezra and Nehemiah, 1–2 Maccabees, com a cota local **4915 PES 4,4**. A biblioteca é especializada em estudos bíblicos e línguas do Oriente Próximo, incluindo siríaco. A informação comprova que o fascículo constava da lista de aquisições, não que esteja atualmente disponível nem que haja acesso remoto. Foi preparada minuta em francês para confirmar presença atual, consulta presencial por pesquisador externo e eventual reprodução limitada. Nenhuma mensagem foi enviada.

As buscas públicas pelo ISBN 9789004184305 em catálogos brasileiros (incluindo consultas direcionadas a USP/DEDALUS, UNICAMP/ACERVUS e Biblioteca Nacional) não confirmaram exemplar no Brasil. A ausência de resultado indexado não prova inexistência. A BOSEB/IFEB em Paris é uma rota concreta fora do Brasil, sujeita à confirmação direta; o registro Hekima também é externo ao Brasil.

Nenhuma imagem de Esdras 7:26 foi obtida; fólio/face/coluna/linhas não determinados; manifest IIIF específico não obtido; aparato Leiden IV.4 não consultado. **ܠܚܝ̈ܐ** permanece confirmada somente na transcrição ETCBC anteriormente examinada, sem confirmação paleográfica. A segunda sanção permanece indeterminada. Nenhuma mensagem foi enviada, nenhum formulário foi preenchido, nenhuma reprodução foi solicitada, nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_40TH_ROUND_AMBROSIANA_REQUEST_AND_LEIDEN_IV4_LIBRARY_ACCESS_2026-12-21.md`. Fontes principais: https://www.ambrosiana.it/en/discover/online-resources/ ; https://www.ambrosiana.it/en/discover/masterpieces/the-digital-library/ ; https://sebina.icp.fr/sebina/repository/opac/acquisitionsBOSEBavril-mai2024.pdf ; https://www.reseau-valdo.fr/bibliotheques-du-reseau/bibliotheque-boseb/ ; https://ccfr.bnf.fr/portailccfr/ark:/16871/00210155 ; https://syriaca.org/cbss/59WDZ8UT .


## 56. Leitura substantiva — quadragésima primeira rodada: condições de consulta BOSEB e rechecagem IIIF Ambrosiana

A página oficial do catálogo ICP/BOSEB confirma que a Biblioteca Jean de Vernon — BOSEB atende áreas de Bíblia, exegese, Oriente Antigo e línguas antigas; oferece consulta no local sem empréstimo domiciliar, livre acesso à maioria dos documentos, auxílio bibliográfico e empréstimo entre bibliotecas. Para público externo, a página oficial de condições de acesso lista entrada diária de €5, cartão de seis entradas por €25, semestral por €95 e anual por €130. O Réseau Valdo confirma as condições gerais. Isso estabelece uma rota presencial formal para leitores externos, mas não confirma a disponibilidade atual do exemplar específico Leiden IV.4 nem a possibilidade de fornecimento por empréstimo entre bibliotecas.

A lista oficial de aquisições BOSEB de abril–maio de 2024 registra o fascículo Leiden IV.4 sob a cota 4915 PES 4,4. A página atual do catálogo ICP/BOSEB informa endereço 74 rue de Vaugirard, enquanto o registro CCFr/BnF da BOSEB, atualizado em 16/09/2025, informa 21 rue d'Assas. A divergência precisa ser resolvida diretamente antes de qualquer deslocamento. A página ICP informa que a Biblioteca Jean de Vernon BOSEB-IFEB reabriu em 2/3/2026 e apresenta horários habituais; a confirmação de horário e endereço para uma data específica continua necessária.

A rechecagem codicológica mantém Ezra–Nehemiah no segundo volume B.21 bis inf., conforme a monografia publicada de Liv Ingeborg Lied. A busca pública não obteve registro verificável do objeto digital específico, identificador persistente, manifest IIIF ou sequência de imagens. Nenhuma imagem de Esdras 7:26 foi obtida; fólio/face/coluna/linhas não determinados; aparato Leiden IV.4 não consultado. **ܠܚܝ̈ܐ** continua confirmada apenas na transcrição eletrônica ETCBC, sem confirmação paleográfica; a segunda sanção permanece indeterminada.

Nenhuma mensagem foi enviada, nenhuma solicitação foi feita, nenhuma reprodução foi pedida, nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_41ST_ROUND_BOSEB_ACCESS_AND_AMBROSIANA_IIIF_RECHECK_2026-12-21.md`. Fontes: https://bibliotheques.icp.fr/opac/library/BOSEB/ICPBO ; https://bibliotheques.icp.fr/opac/article/conditions-dacces/serv_acces ; https://bibliotheques.icp.fr/opac/news/nouvelles-informations-a-compter-de-mars/48 ; https://www.reseau-valdo.fr/bibliotheques-du-reseau/bibliotheque-boseb/ ; https://ccfr.bnf.fr/portailccfr/ark:/16871/00210155 ; https://sebina.icp.fr/sebina/repository/opac/acquisitionsBOSEBavril-mai2024.pdf ; https://viewer.content-select.com/viewer/media/get/37519 .


## 57. Leitura substantiva — quadragésima segunda rodada: catálogo BOSEB, PEB e acesso ao Leiden IV.4

As buscas públicas direcionadas ao catálogo ICP/BOSEB pelo ISBN 9789004184305, título e cota 4915 PES 4,4 não retornaram ficha individual verificável do fascículo. A página institucional confirma serviços e perfil da biblioteca, mas não mostrou estado de circulação, exemplar ou disponibilidade. A lista de aquisições de abril–maio de 2024 continua sendo a evidência específica de que o volume foi adquirido/registrado naquela ocasião; não comprova presença atual.

A BOSEB lista o empréstimo entre bibliotecas (PEB) como serviço geral, mas não publica evidência consultada nesta rodada de que o fascículo IV.4 possa ser emprestado ou de que páginas do aparato possam ser fornecidas digitalmente. A consulta no local sem empréstimo domiciliar permanece como regra geral divulgada. A página de ciências bíblicas do ICP lista recursos Brill sob autenticação ICP; isso não prova acesso remoto público ou acesso de leitor externo ao conteúdo específico.

A divergência de endereço permanece: página operacional ICP/BOSEB indica 74 rue de Vaugirard; registro CCFr/BnF indica 21 rue d'Assas. A atualização institucional de 5/5/2026 informa horários habituais de segunda a quinta, 9h–19h, e sexta, 9h–18h, mas não foi localizada programação específica para dezembro de 2026. Não planejar deslocamento sem confirmação institucional do endereço, horário e disponibilidade do fascículo.

Nenhuma evidência nova sobre Esdras 7:26 foi obtida. Nenhum objeto/manifest IIIF ou imagem de B.21 bis inf. foi identificado; fólio/face/coluna/linhas não determinados; aparato Leiden IV.4 não consultado; **ܠܚܝ̈ܐ** permanece apenas na transcrição ETCBC, sem confirmação paleográfica; segunda sanção indeterminada.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_42ND_ROUND_BOSEB_CATALOG_PEB_AND_ACCESS_RECHECK_EZRA_7_26_2026-12-21.md`. Commit do relatório: `9ee5e2db505d6b581a75e346e07b9c2b2e1ed02c`. Fontes: https://bibliotheques.icp.fr/opac/library/BOSEB/ICPBO ; https://bibliotheques.icp.fr/opac/article/serv_acces ; https://bibliotheques.icp.fr/opac/news/nouvelles-informations-a-compter-de-mars/48 ; https://bibliotheques.icp.fr/opac/article/sciences-bibliques/disc_science_biblique ; https://ccfr.bnf.fr/portailccfr/ark:/16871/00210155 ; https://sebina.icp.fr/sebina/repository/opac/acquisitionsBOSEBavril-mai2024.pdf ; https://syriaca.org/cbss/59WDZ8UT .

Nenhuma mensagem foi enviada, nenhuma solicitação foi feita, nenhuma reprodução foi pedida, nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.


## 58. Leitura substantiva — quadragésima terceira rodada: holdings Hekima e acesso externo ao Leiden IV.4

O catálogo oficial da Hekima University College Library, registro 424486, associa o ISBN 9789004184305 a pt. 4, fasc. 4, Ezra and Nehemia. O conteúdo incompleto distingue esse fascículo de pt. 4, fasc. 3 (Apocalypse of Baruch / 4 Esdras). A tabela de holdings mostra dois itens na JST Library General Stacks, BS 711 OLD, status Available, barcodes 98412 e 98413, mas não discrimina quais fascículos físicos compõem cada item. Logo, a identificação bibliográfica do IV.4 está confirmada; sua disponibilidade física específica ainda não.

O Manual de Política da Hekima (2019) permite que leitores externos usem a biblioteca para pesquisa/referência, sem empréstimo, mediante registro em cada visita. A página atual informa que a JST Library fica ao longo da Joseph Kangethe Road, Nairobi, e publica horário de dias úteis 8h–18h e sábados 9h–13h, além do contato library.support@hekima.ac.ke. A confirmação de regra vigente, entrada, horário e presença do fascículo é necessária antes de qualquer visita.

A FAQ atual orienta estudantes remotos a verificar versão eletrônica ou solicitar cópia digital de capítulo de livro físico. Não estende explicitamente esse serviço a pesquisadores externos. Portanto, não há autorização pública confirmada para digitalização parcial destinada ao CODEX-HNK.

A BOSEB continua com aquisição histórica registrada na cota 4915 PES 4,4, sem ficha individual ou disponibilidade atual verificadas. Nenhum aparato de Ezra 7:26 foi consultado, nenhuma imagem de B.21 bis inf. foi obtida, fólio/face/coluna/linhas continuam não determinados, **ܠܚܝ̈ܐ** permanece apenas ETCBC sem confirmação paleográfica e a segunda sanção permanece indeterminada.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_43RD_ROUND_HEKIMA_HOLDINGS_AND_EXTERNAL_RESEARCH_ACCESS_EZRA_7_26_2026-12-21.md`. Commit do relatório: `48b8f522da5202f1b1b4d4e131d38adfd60d8615`. Fontes: https://library.hekima.ac.ke/cgi-bin/koha/opac-detail.pl?biblionumber=424486 ; https://hekima.ac.ke/wp-content/uploads/2023/09/HUC-Library-Policy.pdf ; https://hekima.ac.ke/library/ ; https://sebina.icp.fr/sebina/repository/opac/acquisitionsBOSEBavril-mai2024.pdf ; https://bibliotheques.icp.fr/opac/article/sciences-bibliques/disc_science_biblique ; https://www.icp.fr/a-propos-de-licp/bibliotheques .

Nenhuma mensagem foi enviada, nenhuma cópia/reprodução foi solicitada, nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.


## 59. Leitura substantiva — quadragésima quarta rodada: metadados dos itens Hekima 98412/98413 e acesso externo

A visualização MARC do registro Hekima 424486 acrescenta metadados dos itens 98412 e 98413: ambos pertencem à JST Library, localização General Stacks, coleção BS Scripture, cota BS 711 OLD; ambos foram adquiridos em 27/02/2014, com fonte de aquisição “Joseph A Fitzmyer”. O campo “last seen” registra 05/04/2014 para 98412 e 27/02/2014 para 98413; os campos de total de empréstimos aparecem vazios. Nenhum campo de item exibido informa fascículo, enumeração, descrição de volume ou nota que associe um dos barcodes especificamente ao Part IV, Fascicle 4. O catálogo segue marcando os dois como Available, mas isso não comprova presença física atual nem identifica o fascículo.

A reconciliação das normas de acesso encontrou: o Hekima Library Policy Manual (2019) permite que Outside Readers usem a biblioteca para pesquisa/referência, sem empréstimo, com registro a cada visita; o Prospectus/Student Handbook 2023–2024 define categorias de usuários e inclui indivíduos pagantes mediante cartão de membro, além de exigir identificação para outros usuários externos. O prospecto permite fotocópias sob observância de copyright. A FAQ institucional atual orienta estudantes remotos a solicitar cópia digital de capítulo de livro físico, mas não estende expressamente o serviço a pesquisadores externos. Portanto, não há autorização pública confirmada para digitalização parcial destinada ao CODEX-HNK.

A página institucional atual informa JST Library na Joseph Kangethe Road, Nairobi, dias úteis 8h–18h, sábados 9h–13h e contato library.support@hekima.ac.ke. A confirmação de disponibilidade física do IV.4, elegibilidade/custo de acesso externo, eventual fotografia pessoal e cópia parcial depende de resposta institucional. Nenhuma mensagem foi enviada.

Nenhuma evidência textual nova foi obtida para Esdras 7:26: aparato Leiden IV.4 não consultado; imagem de B.21 bis inf. não obtida; fólio/face/coluna/linhas não determinados; **ܠܚܝ̈ܐ** permanece somente ETCBC sem confirmação paleográfica; segunda sanção indeterminada. Nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_44TH_ROUND_HEKIMA_ITEM_IDENTIFICATION_AND_EXTERNAL_ACCESS_EZRA_7_26_2026-12-21.md`. Commit do relatório: `d549ce517617b4e35211ffdf73f2eda024ffc277`. Fontes: https://library.hekima.ac.ke/cgi-bin/koha/opac-detail.pl?biblionumber=424486 ; https://library.hekima.ac.ke/cgi-bin/koha/opac-MARCdetail.pl?biblionumber=424486 ; https://hekima.ac.ke/wp-content/uploads/2023/09/HUC-Library-Policy.pdf ; https://hipsir.hekima.ac.ke/wp-content/uploads/2023/09/HUC-Prospectus-2023-2024-1.pdf ; https://hekima.ac.ke/library/ .


## 60. Leitura substantiva — quadragésima quinta rodada: política Hekima 2024–2025 e minuta de consulta

O Prospectus Hekima 2024–2025, posterior ao Prospectus 2023–2024 e ao Manual de Política de 2019, afirma na seção II §2.4 que docentes e estudantes de outras instituições podem consultar e estudar na biblioteca durante o horário de funcionamento, sem privilégios de empréstimo. A seção §2.5 prevê empréstimo interbibliotecário organizado com a biblioteca da instituição na qual o usuário está registrado. A seção IV exige identificação de usuários externos (ID, documento nacional ou passaporte), informa que fotocópias podem ser feitas sob observância das regras de copyright e determina que materiais de referência sejam lidos na biblioteca. O Prospectus 2024–2025 não repete a categoria “paid-up individuals” presente no Prospectus 2023–2024. A elegibilidade de pesquisador independente sem vínculo institucional, portanto, permanece não confirmada; não se deve presumir que a categoria antiga continua vigente.

A descrição do empréstimo interbibliotecário no prospecto 2024–2025 é geral na seção II, mas as regras detalhadas da seção IV descrevem solicitações processadas pelo escritório Hekima para estudantes e funcionários. Isso não demonstra que um pesquisador externo possa pedir diretamente o fascículo, nem que o volume seja elegível para PEB. Fotocópia presencial está prevista sob copyright; não há autorização pública demonstrada para digitalização e envio remoto a pesquisador externo.

A rechecagem do registro Koha 424486 não distinguiu os itens 98412 e 98413 por fascículo. A documentação técnica do Koha explica que holdings de exemplares são mantidos em campos específicos (MARC 952 em MARC21), mas isso não substitui dados de enumeração/nota de exemplar que não aparecem no registro público consultado. As tentativas de abrir a visualização MARC e consultar OPAC diretamente por barcode não foram renderizadas nesta rodada. Nenhum dado novo identifica qual item corresponde ao IV.4.

Foi preparada minuta em inglês para library.support@hekima.ac.ke perguntando: se os dois barcodes são duplicatas, volumes ou fascículos diferentes; qual deles contém Part IV, Fascicle 4; se está fisicamente disponível; regras de consulta por visitante; elegibilidade de pesquisador independente; e condições de fotocópia/digitalização limitada. A minuta permanece no relatório, com campos pessoais em branco, e **não foi enviada**.

Nenhuma evidência textual nova foi obtida para Esdras 7:26. O aparato Leiden IV.4 não foi consultado; imagem de B.21 bis inf. não obtida; fólio/face/coluna/linhas não determinados; **ܠܚܝ̈ܐ** continua somente na transcrição ETCBC sem confirmação paleográfica; segunda sanção indeterminada. Nenhum estudo TE/TD/FE foi iniciado ou aprovado; nenhuma mensagem ou pedido de reprodução foi enviado; nenhuma alteração foi feita na fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_45TH_ROUND_HEKIMA_ACCESS_POLICY_AND_QUERY_DRAFT_EZRA_7_26_2026-12-21.md`. Commit do relatório: `ab0b79ec88b088517e96e001b9a9ce323ad280f7`. Fontes: https://hekima.ac.ke/wp-content/uploads/2024/08/2024-2025-Prospectus_compressed.pdf ; https://hipsir.hekima.ac.ke/wp-content/uploads/2023/09/HUC-Prospectus-2023-2024-1.pdf ; https://hekima.ac.ke/wp-content/uploads/2023/09/HUC-Library-Policy.pdf ; https://library.hekima.ac.ke/cgi-bin/koha/opac-detail.pl?biblionumber=424486 ; https://library.hekima.ac.ke/cgi-bin/koha/opac-MARCdetail.pl?biblionumber=424486 ; https://koha-community.org/manual/latest/pt/html/cataloging.html .


## 61. Leitura substantiva — quadragésima sexta rodada: restrições Ambrosiana e rotas digitais/institucionais

A página oficial da Veneranda Biblioteca Ambrosiana, *Norme per la consultazione di manoscritti e stampati*, lista expressamente B.21 bis inf. entre os materiais normalmente excluídos da consulta presencial. A consulta excepcional pode ser autorizada para necessidades extraordinárias de pesquisa e estudo, mediante pedido fundamentado à Direção. A consulta comum também exige formação/prática com manuscritos ou carta de apresentação de docente/instituição para quem não satisfaz esse requisito. Portanto, B.21 bis inf. não deve ser tratado como disponível para consulta presencial ordinária; nenhuma solicitação excepcional foi enviada.

O catálogo especializado Mnamon confirma que os dois volumes B.21 inf. e B.21 inf. bis possuem fac-símiles digitais em alta resolução via IIIF. A rota do catálogo Ambrosiana foi aberta, mas retornou verificação JavaScript. Nenhum identificador de objeto, manifest IIIF, canvas ou imagem de Esdras 7:26 foi obtido. A existência de fac-símile digital está confirmada por Mnamon, mas o acesso ao fólio específico permanece não resolvido.

O registro Hekima 424486 confirma bibliograficamente Part IV, Fascicle 4 (Ezra and Nehemia), ISBN 9789004184305, e lista holdings 98412 e 98413 como Available, ambos sob JST Library / General Stacks / BS Scripture / BS 711 OLD. O registro não vincula cada barcode a fascículo específico; “Available” não prova presença física atual. A BOSEB mantém apenas o registro histórico de aquisição IV.4, cota 4915 PES 4,4, sem disponibilidade atual confirmada.

A documentação ETCBC confirma que Brill Peshitta Online contém texto principal e variantes do aparato crítico dos volumes Leiden publicados. Notre Dame lista Peshitta Online como recurso eletrônico institucional; guia de acesso de biblioteca italiana demonstra fluxo de autenticação institucional/OpenAthens. Isso sugere rota de acesso por biblioteca assinante, mas não comprova credencial do usuário nem consulta efetiva de Ezra 7:26. O leitor Brill não foi navegado até o versículo e o aparato não foi consultado.

Nenhuma evidência textual/paleográfica nova: **ܠܚܝ̈ܐ** permanece somente na transcrição ETCBC sem confirmação visual; fólio/face/coluna/linhas não determinados; segunda sanção de Esdras 7:26 indeterminada. Nenhum e-mail foi enviado, nenhuma reprodução solicitada, nenhum estudo TE/TD/FE iniciado/aprovado e nenhuma alteração foi feita na fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_46TH_ROUND_AMBROSIANA_ACCESS_RESTRICTIONS_AND_LEIDEN_DIGITAL_ROUTES_EZRA_7_26_2026-12-21.md`. Commit do relatório: `d77a1447c3473cc60acdb78ea62bcb37c46fa391`. Fontes: https://www.ambrosiana.it/ambrosiana-info/biblioteca/norme-per-la-consultazione-di-manoscritti-e-stampati/ ; https://mnamon.sns.it/index.php?id=26&lang=en&page=Risorse ; https://ambrosiana.comperio.it/biblioteca-digitale/search/lst?facets-lang=syr ; https://library.hekima.ac.ke/cgi-bin/koha/opac-detail.pl?biblionumber=424486 ; https://sebina.icp.fr/sebina/repository/opac/acquisitionsBOSEBavril-mai2024.pdf ; https://etcbc.nl/bible/the-brill-peshitta-portal-project/ ; https://www.library.nd.edu/databases/b14589d6-fe61-4383-8bf1-cbaf73889eb0 ; https://scholarlyeditions.brill.com/peso/ ; https://biblioteca.biblico.it/assets/documents/Peshitta.pdf .

Próxima diligência: priorizar verificação de credencial institucional para Brill Peshitta Online; em paralelo, solicitar (sem enviar automaticamente) confirmação interna Hekima dos barcodes e pedir à Ambrosiana identificador IIIF/manifest e orientação para eventual autorização excepcional. Não iniciar estudos TE/TD/FE nem alterar a fonte Bíblia HNK-MAV antes de confirmação textual e dos processos aprovados.


## 62. Leitura substantiva — quadragésima sétima rodada: acesso institucional ao Brill Peshitta Online e busca IIIF

A página oficial Brill e a documentação ETCBC confirmam que Peshitta Online é a edição eletrônica do Peshitta Institute/IOSOT e contém texto principal e variantes do aparato crítico dos 15 volumes Leiden publicados. A plataforma usa autenticação institucional por SAML, login individual, passcode ou reconhecimento de IP quando habilitado. A FAQ explica que o conteúdo do leitor não é indexado por mecanismos de busca salvo Open Access. Nesta rodada não foi possível entrar no leitor, consultar Ezra 7:26 ou abrir o aparato.

Foram confirmadas três instituições que listam Peshitta Online:
- Pontificio Istituto Biblico (PBI), Roma: a página oficial de bases de dados lista Peshitta Online. A admissão de externos é analisada pelo bibliotecário e limitada a materiais específicos indisponíveis em outras bibliotecas; podem ser exigidos pagamento e carta de garantia. Consulta presencial é uma rota concreta, sujeita à admissão.
- Pontificio Istituto Orientale (PIO), Roma: lista Peshitta Online e usa OpenAthens para recursos eletrônicos. Pesquisadores externos podem pedir autorização para consulta presencial; a política afirma que externos autorizados consultam recursos digitais na sala de leitura, mas não têm acesso eletrônico remoto externo. Não presumir que OpenAthens conceda acesso remoto a visitantes.
- University of Notre Dame: Peshitta Online consta dos recursos institucionais. Visitantes podem usar algumas bases licenciadas em estações locais, mas a própria universidade alerta que nem todos os recursos licenciados são liberados para visitantes; acesso remoto é restrito à comunidade institucional. É necessário confirmar especificamente Peshitta Online antes de qualquer deslocamento.

Pesquisas públicas em domínios institucionais brasileiros e no Portal CAPES não localizaram evidência de assinatura brasileira de Peshitta Online. Isso não prova ausência de assinatura: catálogos podem não ser indexados e autenticação pode ser por IP ou login. Não foi presumido vínculo institucional do usuário.

Quanto ao IIIF, a Ambrosiana confirma Biblioteca Digital pública/gratuita e padrão IIIF; Mnamon havia confirmado fac-símiles digitais de B.21 inf. e B.21 inf. bis. A documentação do Jubilees Palimpsest Project descreve um repositório IIIF próprio com sete objetos Ambrosiana selecionados (C73inf, A79inf, F130sup, H190inf, O39sup, S36sup, entre outros no escopo descrito); B.21 bis inf. não consta dessa lista. Isso delimita apenas o repositório do projeto e não prova ausência do códice no acervo digital Ambrosiana. Nenhum manifest, ID, canvas ou imagem de Esdras 7:26 foi obtido. A política Ambrosiana lista B.21 bis inf. entre manuscritos normalmente excluídos de consulta presencial, com possibilidade de exceção mediante pedido fundamentado.

Nenhuma evidência textual/paleográfica nova: **ܠܚܝ̈ܐ** permanece apenas ETCBC sem confirmação visual; fólio/face/coluna/linhas não determinados; segunda sanção indeterminada. Nenhum e-mail foi enviado, acesso institucional ativado, assinatura adquirida ou reprodução solicitada. Nenhum estudo TE/TD/FE foi iniciado/aprovado e nenhuma alteração foi feita na fonte Bíblia HNK-MAV.

Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_47TH_ROUND_BRILL_ACCESS_AND_IIIF_IDENTIFICATION_EZRA_7_26_2026-12-21.md`. Commit do relatório: `1fad19587155a99d90e9f806c3a05ad4c0f45d37`. Fontes: https://scholarlyeditions.brill.com/peso/ ; https://etcbc.nl/bible/the-brill-peshitta-portal-project/ ; https://scholarlyeditions.brill.com/faq/ ; https://scholarlyeditions.brill.com/howto/ ; https://biblioteca.biblico.it/en/resources/databases ; https://biblioteca.biblico.it/en/library-use ; https://biblioteca.orientale.it/en/research/databases/ ; https://biblioteca.orientale.it/en/regulations/ ; https://www.library.nd.edu/visitor-information ; https://www.library.nd.edu/special-borrowers ; https://www.ambrosiana.it/en/discover/masterpieces/the-digital-library/ ; https://mnamon.sns.it/index.php?id=26&lang=en&page=Risorse ; https://palimpsest.stmarytx.edu/aboutjubpal.html ; https://palimpsest.stmarytx.edu/AmbrosianaArchive/Reports/WhitePaper-20191130.html ; https://www.ambrosiana.it/en/ambrosiana-info/biblioteca/rules-for-the-consultation-of-manuscripts-and-printed-materials/ .

Próxima diligência: preparar minutas não enviadas ao PIO/PBI/Notre Dame e Brill para confirmar consulta de Ezra 7:26/aparato e condições de visitante; se o usuário indicar instituição de vínculo no Brasil, verificar assinatura local. Continuar busca do manifest IIIF próprio de B.21 bis inf. Não iniciar estudos TE/TD/FE nem alterar a fonte Bíblia HNK-MAV antes de confirmação textual e dos processos aprovados.
