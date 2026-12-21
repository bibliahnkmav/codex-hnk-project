# Histórico de conversa — 2026-12-21 — Correção da fronteira e integração modular da Bíblia HNK-MAV

- **Projeto:** CODEX-HNK
- **Data:** 2026-12-21
- **Tipo:** decisão de escopo, autorização de consulta de fonte e inventário inicial
- **Status:** AS recebido; estratégia modular aprovada; inventário inicial registrado; classificação integral e incorporação de conteúdo pendentes.

## 1. Determinação do proprietário

O proprietário corrigiu expressamente a fronteira anteriormente registrada: o repositório original Bíblia HNK-MAV continua independente e não pode ser alterado pelo CODEX-HNK, mas o CODEX pode e deve utilizar materiais provenientes dele para enriquecer seus próprios módulos e estruturas.

O proprietário respondeu **AS** à adoção da integração modular como padrão. Não será feito espelhamento integral automático do repositório-fonte.

## 2. Decisão registrada

A decisão foi formalizada em `docs/governance/DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`.

Ela supersede entendimentos anteriores de exclusão total de consulta, uso ou incorporação. Permanecem vigentes a independência editorial, a proibição de escrita no repositório-fonte, a preservação de autoria, status, decisões e proveniência.

As mudanças anteriores no Product Brief, First Journey, Portal, catálogo e contratos não foram revertidas automaticamente. Serão reavaliadas individualmente, preservando alterações técnicas independentes e evitando rollback indiscriminado.

## 3. Consulta somente leitura realizada

- Fonte: `bibliahnkmav/biblia-hnk-mav`, branch `main`.
- Commit fonte consultado: `29c8ed7e97a867b9de629f0c161ffe212577a059`.
- Inventário da árvore: 160 caminhos, 135 arquivos e 25 diretórios.
- Amostras examinadas: princípios editoriais consolidados, especificação operacional TE/TD/FE e textos aprovados dos Salmos 23 e 91.
- Nenhuma escrita, commit, branch, PR, issue ou alteração de configuração foi realizada no repositório-fonte.

## 4. Artefatos criados no CODEX-HNK

- `docs/governance/DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md` — commit `2c6cd18c000d8001c399748d54d8fb5bc51e03cf`.
- `docs/sources/biblia-hnk-mav/SOURCE_INVENTORY_2026-12-21.md` — commit `0fb0a17eafab840851d6985e4b4b55b0823a9543`.

## 5. Limites e pendências

- O inventário é inicial; os 135 arquivos ainda não foram classificados individualmente.
- Nenhum texto ou estudo foi copiado para uso operacional no CODEX nesta etapa.
- Direitos de terceiros, traduções, edições e citações devem ser avaliados antes de reprodução.
- Os quatro arquivos MAV ambíguos do CODEX devem ser reclassificados à luz da decisão atual.
- A remediação anterior do Portal e catálogo deve ser reavaliada, sem presumir que todo conteúdo bíblico precise ser distribuído no Portal.
- A varredura integral dos blobs do CODEX continua pendente.
- A tarefa 01 permanece aberta; a tarefa 02 não deve começar antes de sua conclusão formal.

## 6. Evidência de estado

- HEAD do CODEX consultado antes da decisão: `65a00081875cc08b0b7e24d7840c84dd1aaf4118`.
- O repositório-fonte foi consultado em modo somente leitura.
- Aprovação AS: integração modular como forma padrão de utilização de materiais da Bíblia HNK-MAV no CODEX-HNK.

## 7. Classificação dos arquivos MAV ambíguos e direitos de uso

A inspeção integral direcionada dos quatro arquivos ambíguos confirmou que eles pertencem a pesquisa teológica/eclesiológica MAV e a propostas arquiteturais CODEX, não a cópias do corpus editorial da Bíblia HNK-MAV. Foram preservados e classificados em `docs/audits/MAV_AMBIGUOUS_FILES_CLASSIFICATION_2026-12-21.md`.

Também foram consultados README, CHANGELOG, CONTRIBUTING e DEC-2026-12-20-006 no repositório-fonte. A fonte não declara licença pública nos metadados consultados, e DEC-2026-12-20-006 afirma que a aprovação da especificação TE/TD/FE não concede direitos de reprodução/distribuição ao CODEX-HNK, Portal ou terceiros. Assim, a integração modular começa por referências, metadados, proveniência e análises originais; a cópia integral de textos/estudos depende de autorização de reprodução e avaliação dos direitos de cada componente.

Nenhuma escrita foi realizada no repositório-fonte.

## 8. Catálogo dos 135 arquivos e reavaliação da remediação anterior

Foi criado `docs/sources/biblia-hnk-mav/FILE_CLASSIFICATION_CATALOG_2026-12-21.md`, contendo os 135 caminhos da fotografia da fonte em `3d5057f0f47c3117a6ea7b8373b169665346d2bb`, com blob SHA, tamanho, classe funcional e status preliminar. A classificação é baseada em caminho/nome/metadados; não equivale à leitura substantiva de cada arquivo.

Foi criado `docs/audits/CODEX_BIBLE_HNK_MAV_REMEDIATION_REASSESSMENT_2026-12-21.md`, que avalia as mudanças anteriores sem recomendar rollback indiscriminado. Quatro documentos normativos continham proibição absoluta e foram corrigidos:
- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`;
- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`;
- `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`;
- `docs/implementation/HNK_PRACTICE_IMPLEMENTATION_PREFLIGHT_AND_PORTAL_SHELL_V0.md`.

Os Product Brief e First Journey permanecem como drafts genéricos; o Portal e o schema não foram alterados nesta revisão. A opção específica de estudo bíblico e a modelagem TE/TD/FE exigem decisão de produto e schema versionado, com migração e testes. Os gates de direitos, aprovação, proveniência e renderer permanecem fail-closed.

## 9. Leitura substantiva da fonte — primeira rodada

Foi feita leitura direta dos princípios editoriais consolidados, política de status/versões, status dos documentos, DEC-003 a DEC-006, especificação TE/TD/FE v0.1.2, templates TE/TD/FE/FE-NA, textos aprovados e notas de status dos Salmos 23 e 91, além de README e CONTRIBUTING.

O relatório completo desta rodada está em `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOURCE_REVIEW_2026-12-21.md` (commit `b7e9c2ccc01aa993e81a6bd69e3fb387cc022b6a`). Conclusões verificadas:
- TE → TD → FE oficial é a cadeia metodológica obrigatória;
- FE-NA é modalidade contextual opcional, não quarto modelo-base;
- TEMPLATE não significa estudo instanciado ou aprovado;
- os textos dos Salmos 23 e 91 estão aprovados, mas os estudos TE/TD/FE oficiais permanecem NÃO_INICIADOS;
- estudos históricos/exploratórios não podem ser promovidos automaticamente a TE;
- DEC-006 não concede direitos de reprodução/distribuição ao CODEX/Portal/terceiros.

A leitura não abrangeu integralmente os 135 arquivos. A fonte foi consultada somente para leitura; nenhum commit ou alteração foi realizado nela. A tarefa 01 permanece aberta.


## 10. Segunda rodada substantiva — governança e produção

Foram lidos o Guia Mestre GPT e Histórico v1.0.2, Banco Mestre Central — Fonte Histórica v0.1.0, Plano Mestre v0.1.0, Protocolo de Produção v1.0.1, Checklist e Revisão Consolidada do Pacote Operacional. O relatório está em `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_AND_PROCESS_REVIEW_2026-12-21.md` (commit `ee2c961b7a8ffec69c738060097671934692ee72`).

Foram identificados dois conflitos temporais em documentos-fonte antigos: (1) Plano Mestre seção 11 ainda chama o TE do Salmo 23 de EM_REVISAO, contrariando a retificação posterior e DEC-006, que mantêm os estudos oficiais NÃO_INICIADOS; (2) Banco Mestre Central histórico diz não localizar texto integral aprovado do Salmo 23, informação superada pelo arquivo canônico posterior e sua nota de status. Ambos são preservados como históricos; nenhuma edição será feita pelo CODEX no repositório-fonte. SRC-006 e o Banco Mestre integral que o incorpora permanecem restritos. A Tarefa 1 continua aberta.


## 11. Terceira e quarta rodadas — Salmos e pesquisa linguística

Foram examinadas as auditorias históricas dos Salmos 23 e 91 e os índices/protocolos de pesquisa lexical. Relatórios:
- `docs/sources/biblia-hnk-mav/SUBSTANTIVE_PSALMS_23_91_AUDIT_REVIEW_2026-12-21.md` (commit `73faa41c61aa3641736182959ed1d212e1eab1fa`);
- `docs/sources/biblia-hnk-mav/SUBSTANTIVE_LEXICAL_RESEARCH_REVIEW_2026-12-21.md` (commit `1ae6fa26dc0ede8fa8c3d1e57c2c570ea548dd29`).

As auditorias confirmam que os textos dos Salmos 23 e 91 estão aprovados, mas os estudos oficiais permanecem NÃO_INICIADOS; não há conjunto independente de comentários de rodapé concluído para o Salmo 23; materiais históricos não são TE/TD/FE oficiais. Os índices hebraico e grego estão em triagem de referências candidatas; o índice aramaico contém extração piloto parcial. Nenhum desses dados deve ser tratado como concordância lexical validada. As fontes digitais possuem licenças distintas e restrições, inclusive CC BY-NC e EULA em alguns conjuntos, exigindo avaliação antes de redistribuição.

Nenhuma escrita foi realizada no repositório Bíblia HNK-MAV. A Tarefa 1 permanece aberta; leitura de transcrições originais/reconciliadas e varredura integral do CODEX continuam pendentes.


## 12. Quinta rodada — transcrições normativas históricas e estudo-base do Salmo 23

Foram lidos diretamente o PDD atualizado de 15/12/2026 (transcrição com SHA do DOCX original), o Documento Mestre de Estudos v1.0 (transcrição com SHA do DOCX original) e o estudo-base histórico do Salmo 23. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HISTORICAL_DOCUMENTS_REVIEW_2026-12-21.md` (commit `43d0c9b9366078cce52f459d30d7b67cd0fab565`).

O PDD é referência histórica aprovada, mas sua vigência consolidada permanece em revisão. O Documento Mestre v1.0 é metodologia histórica aprovada em seu escopo original, com foco especial em recuperação; a arquitetura posterior TE → TD → FE oficial e FE-NA contextual deve prevalecer em novos conteúdos. O estudo-base do Salmo 23 é manuscrito expositivo histórico, não TE/TD/FE oficial. Afirmações clínicas/científicas exigem fontes verificáveis e atuais; afirmações específicas de NA exigem literatura oficial. Nenhuma alteração foi feita no repositório-fonte.


## 13. Sexta rodada — fontes SRC e reconciliações

Foram examinados SRC-001, SRC-005, SRC-008, as cópias reconciliadas SRC-005/SRC-008 e as auditorias documentais de fechamento, integridade e estrutura SRC-001 a SRC-010. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOURCE_TRANSCRIPTS_REVIEW_2026-12-21.md` (commit `e1c735e025e65683e50db314d8b1524d4f9f260f`).

Confirmações: SRC-001 é estudo histórico do Salmo 91, não TE; SRC-005 é manuscrito/proposta, não FE oficial; SRC-008 é discussão histórica, não aprovação isolada; SRC-006 permanece restrito; SRC-003/007 têm transcrições com limites de equivalência; o Banco Mestre histórico não foi migrado integralmente. SRC-002, SRC-004, SRC-009 e SRC-010 ainda não foram lidos integralmente nesta rodada. Nenhuma escrita foi feita na fonte.


## 14. Sétima rodada — leitura dos SRC-002, SRC-004, SRC-009 e SRC-010

Foram lidos integralmente SRC-002, SRC-004, SRC-009 e SRC-010. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SRC_002_004_009_010_REVIEW_2026-12-21.md` (commit `fefc7c39895b5b37c9e46b33644547f9c337bc52`). SRC-002 é planejamento histórico de duração; SRC-004 é proposta histórica de integração Bíblia/NA/terapia; SRC-009/010 são propostas históricas de acessibilidade/familiaridade. As decisões posteriores formalizadas prevalecem. Com isso, SRC-001 a SRC-010 têm classificação substantiva inicial, exceto a leitura contextual integral do SRC-006, restrito. A migração integral do Banco Mestre continua pendente. Nenhuma escrita na fonte.


## 15. Varredura da árvore CODEX por caminhos — nova fotografia

A árvore recursiva do CODEX foi consultada no snapshot `63ae369c9b80ff805bb0bf19c74a79b5358050f1`, com 3.185 entradas: 2.659 blobs e 526 diretórios, sem truncamento. A varredura de nomes/caminhos identificou 17 caminhos com termos relacionados à Bíblia/MAV, todos classificados em `docs/audits/CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md` (commit `69f1d201831ed46b96e9d669241971755fc83ec8`). Os quatro arquivos MAV ambíguos permanecem preservados; os demais são artefatos de integração/proveniência. A busca textual do conector retornou zero resultados não utilizáveis para sete termos, portanto não comprova ausência de referências em conteúdo. A leitura integral dos 2.659 blobs permanece pendente. A Tarefa 1 não está encerrada.


## 16. Reavaliação do catálogo e resultado CI — schema 3.0.0

A revisão de Product Brief, First Journey, contrato/design de admissão, Portal e código do catálogo está em `docs/audits/HNK_PRACTICE_MODULAR_BIBLE_INTEGRATION_REASSESSMENT_2026-12-21.md` (atualizado no commit `215fac5b9af94109f398af4b1bc04eeaab4ac62e`). O Product Brief/First Journey permanecem genéricos e Draft; Portal mantém cinco domínios sem domínio bíblico; o catálogo está vazio; schema 3.0.0 suporta referências externas e direitos, mas ainda não codifica domínio de estudo bíblico nem TE→TD→FE. Isso fica para Tarefas 4 e 8.

Foi encontrado resíduo de validação: `study_models` havia sido removido de `types.ts`, mas ainda era aceito pela lista de chaves em `validation.ts`. Removido em `c3bb2f04223750c3fa670f35f77f2f90954c3688` e adicionado teste de rejeição em `64ce3e875d1b3229770887be99f5c2723551faf6`.

CI: run `50815082541` (HNK Practice catalog validation) **SUCCESS**, com typecheck, 13 testes unitários e typecheck Portal; run `50815081103` (Day 001 Web E2E) **FAILURE** na instalação de dependências, com `ERR_PNPM_NO_LOCKFILE`; build e E2E foram ignorados. O lockfile está versionado no commit; a causa exata da mensagem do runner permanece pendente. Não declarar E2E aprovado.


## 17. Oitava rodada — decisões de infraestrutura e modelo de dados

Foram lidos DEC-001/002, política de backup, status dos documentos, README do Banco Mestre, esquema conceitual, README do modelo de dados e complemento de quadros do Documento Mestre v1.0. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_DATA_MODEL_REVIEW_2026-12-21.md` (commit `ea19329d9284bfc7709b21c8cc9b43f043b094e7`).

A leitura confirma GitHub como fonte oficial, Markdown como formato canônico, distinção de passagem/conteúdo/content_type/study_model/versão/status e cadeia TE→TD→FE. O modelo é conceitual, não implementação. Identificada linha desatualizada em STATUS_DOS_DOCUMENTOS: v0.1.1 EM_REVISAO, embora DEC-006 e revisão consolidada aprovem v0.1.2. O CODEX registra o conflito sem editar a fonte. Nenhuma escrita na fonte.


## 18. Nona rodada — minutas e modelos históricos

Foram lidos PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0 (todos EM_REVISAO), além do fluxo e modelos históricos TE/TD/FE. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_DRAFTS_AND_HISTORICAL_MODELS_REVIEW_2026-12-21.md` (commit `5d295b95f9d47cd9f3d599c8ed443174353a071f`). As minutas não são normas aprovadas; a especificação operacional v0.1.2 aprovada por DEC-006 prevalece para o fluxo atual. Templates atuais são referência operacional, modelos antigos permanecem históricos. Nenhuma escrita na fonte.


## 19. Décima rodada — pesquisa “A Graça Salvadora”

Foram lidos Histórico de Desenvolvimento, Plano de Pesquisa Preliminar, Inventário Bíblico Mestre Fase 1 e auditorias preliminares dos lotes lexicais 1 e 2. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOTERIOLOGY_RESEARCH_REVIEW_2026-12-21.md` (commit `8803268935f69597c9313833af41cd8640de332c`). A tese permanece hipótese; inventários e auditorias são preliminares; o histórico é reconstruído, não transcrição literal. O material pode ser referenciado como pesquisa governada, não como doutrina ou estudo oficial. Nenhuma escrita na fonte.


## 20. Décima primeira rodada — conferência lexical OSHB e passagens-chave

Foram lidos inventários lexicais Fase 2 lotes 1/2, conferências hebraicas, conferência OSHB v2.2 de ocorrências candidatas e caderno de Gn 2:7, Ez 36:26–27, Rm 12:1–2 e 1Ts 5:23. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_LEXICAL_OCCURRENCE_VERIFICATION_REVIEW_2026-12-21.md` (commit `bc5da0e6a65e7d6235123799a3571d1c8bf3e4f9`). A conferência confirma ocorrências específicas de נֶפֶשׁ/רוּחַ/לֵב/לֵבָב em OSHB v2.2, sem validar os índices completos nem substituir BHS/BHQ; versificação dos Salmos e colação crítica continuam pendentes. O caderno de quatro passagens permanece preliminar, não TE oficial nem antropologia sistemática. Foi acrescentado adendo de precisão ao relatório lexical anterior. Nenhuma escrita na fonte.


## 21. Décima segunda rodada — atualização de Esdras 7:16–19 na fonte

A branch fonte avançou 10 commits desde o HEAD `caa686a...` para `84350a3b19ee9d7d256ed1eb5686d84127c3a83a`. O diff alterou o piloto aramaico e o índice aramaico, acrescentando auditorias de Esdras 7:16–19 e síntese integrada de 7:12–19. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_EZRA_7_16_19_REVIEW_2026-12-21.md` (commit `e002bc7713e560cddc0cc2bb17bc487cdcaf66ed`). As linhas foram conferidas no navegador CAL, mas verbetes individuais, gramática independente, BHS/BHQ, LXX crítica e Peshitta permanecem pendentes. A pesquisa continua preliminar e não é TE oficial. Nenhuma escrita foi feita na fonte.


## 22. Atualização da varredura de caminhos CODEX

A varredura recursiva foi repetida no HEAD `d673daf5c50c803d2eaeffcc1197a033bcaca874`: 3.195 entradas (2.667 blobs e 528 diretórios), árvore não truncada; 23 caminhos com termos Bíblia/MAV, classificados no relatório `docs/audits/CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md` (atualizado no commit `550f316ee3be5b9b33b9b083ee8d5c0b93c8273b`). São quatro arquivos MAV ambíguos e dezenove artefatos de integração/proveniência. A varredura de conteúdo integral permanece pendente.


## 23. Décima terceira rodada — governança editorial e Salmos 23/91

Foram lidos princípios editoriais, políticas de status/versionamento e backup, decisões DEC-2026-12-18-001/002, DEC-2026-12-19-003 e DEC-2026-12-20-004/005/006, especificação operacional TE/TD/FE v0.1.2, textos aprovados dos Salmos 23 e 91, histórico do Salmo 23 e auditoria do estudo histórico do Salmo 91. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_AND_PSALMS_23_91_REVIEW_2026-12-21.md` (commit `1152c834086b337abe6a2f2c74025c25495954a4`). Confirma-se que ambos os textos estão aprovados, mas TE/TD/FE e FE-NA permanecem NÃO_INICIADOS. DEC-2026-12-20-006 aprova a especificação, não inicia estudos e não concede direitos de reprodução ao CODEX/Portal/terceiros. Nenhuma escrita na fonte.


## 24. Décima quarta rodada — templates, checklist, protocolo e esquema conceitual

Foram lidos TEMPLATE_TE/TD/FE/FE-NA, checklist, protocolo v1.0.1, revisão consolidada, README de estudos, README do Banco Mestre e esquema conceitual. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_TEMPLATES_AND_SCHEMA_REVIEW_2026-12-21.md` (commit `ac41123bc3f365867db84b0ff7979cdf867ce3f9`). A cadeia TE → TD → FE oficial e a FE-NA contextual estão coerentes. Achados: README ainda marca a especificação v0.1.2 como EM_REVISAO, embora DEC-2026-12-20-006 a aprove; TEMPLATE_TE usa status TEMPLATE no front matter mas “Status: RASCUNHO” no corpo; a revisão consolidada afirma README alinhado, divergindo do arquivo vigente. Nenhuma escrita na fonte.


## 25. Atualização — varredura CODEX e busca de conteúdo

Snapshot recursivo em `4960ebfd7045d83cacd6c8e34cf0fe0dc0bca21b`: 3.198 entradas (2.670 blobs, 528 diretórios), sem truncamento; 24 caminhos relacionados classificados. Busca GitHub para sete expressões-chave retornou zero resultados com `incomplete_results=true`, portanto não comprova ausência de referências. A leitura integral dos blobs CODEX continua pendente. Relatórios de auditoria atualizados nos commits `79ec5315cb932cb91a7572fd4a58f350c1d2b95d` e `1bcacd50d7d5f703a0d6fb307e12299a42bd13b3`.


## 26. Décima quinta rodada — atualização aramaica de Esdras 7:20–24

A fonte avançou três commits até `65359d58fdd5e4f6233c54ab3a5ce21adb7dd59d`, modificando o piloto aramaico e o índice lexical com auditoria de Esdras 7:20–24. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_EZRA_7_20_24_REVIEW_2026-12-21.md` (commit `00487ae22897a662dac62b834f22de3a70cf827a`). A pesquisa permanece preliminar; transcrição de trabalho, com CAL individual, Cook/Rosenthal, BHS/BHQ, LXX crítica e Peshitta pendentes. Nenhuma escrita na fonte.


## 27. Décima sexta rodada — atualização aramaica de Esdras 7:25–26

A fonte avançou dois commits até `ebf18c5649818c041069682e9943c055e413b8cf`, modificando piloto aramaico e índice com auditoria de Esdras 7:25–26. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_EZRA_7_25_26_REVIEW_2026-12-21.md` (commit `e732cf3811294c667ab3dff2f8f0193b5e0dcd84`). A unidade encerra o rescrito 7:12–26; permanece pesquisa preliminar com variantes e pendências críticas registradas. Nenhuma escrita na fonte.


## 28. Décima sétima rodada — síntese integrada do rescrito Esdras 7:12–26

A fonte avançou dois commits até `f716339ba22e9b01c0da817e9baea3031412f816`, com síntese integrada do rescrito aramaico 7:12–26 no piloto e índice. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_EZRA_7_12_26_SYNTHESIS_REVIEW_2026-12-21.md` (commit `05d05cc6b1cef2f542998d598434ca0ef932635c`). A síntese separa a voz do decreto da interpretação de Ezra em 7:27–28, organiza nove unidades administrativas e mantém abertas questões textuais, lexicais e históricas. Não é TE oficial. Nenhuma escrita na fonte.


## 29. Décima oitava rodada — revalidação da fronteira modular no CODEX

Foram reexaminados Product Brief, First Journey, contrato e design de admissão, preflight, matriz de capacidades, Portal, catálogo vazio, tipos/validação/admission e mapa de autoridade. Relatório: `docs/audits/CODEX_MODULAR_BIBLE_BOUNDARY_REVALIDATION_2026-12-21.md` (commit `574ad9f1dd326e18f28f9ee43811080d7ad9db56`). Confirma-se: integração modular é permitida sob DEC-007; Portal e catálogo continuam sem conteúdo bíblico; schema 3.0.0 não possui domínio bíblico nem dependências TE/TD/FE; isso fica para Tarefas 4 e 8. A antiga exclusão total foi superada. Revisão estática direcionada, não varredura integral dos blobs. Nenhuma escrita na fonte.


## 30. Décima nona rodada — matrizes contextuais hebraicas

Foram lidas as matrizes de Gênesis, Torá, históricos, poéticos/sapienciais e proféticos do OSHB/WLC v2.2 para *nephesh*, *ruach*, *lev* e *levav*. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HEBREW_CONTEXT_MATRICES_REVIEW_2026-12-21.md` (commit `5918d5f8bd11dfbdb51b86ae52e8414b9b0278da`). As extrações são automatizadas e as classificações preliminares; não são colação BHS/BHQ, análise morfológica completa ou decisão antropológica. A porção aramaica de Daniel e a comparação com LXX/Peshitta permanecem separadas. Nenhuma escrita na fonte.


## 31. Vigésima rodada — protocolo textual e direitos de corpus

Foram lidos o protocolo de base textual/índices linguísticos e o registro de fontes digitais, com atenção a corpora, status por ocorrência, licenças e limitações de CAL/BHSA/OSHB/MorphGNT/LXX/WHM/Mova. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_TEXTUAL_PROTOCOL_AND_CORPUS_RIGHTS_REVIEW_2026-12-21.md` (commit `020bab652c125afc9ea9c9727137546e00a29e07`). A pesquisa deve separar hebraico, aramaico bíblico, NT grego, LXX e Peshitta; licenças são por texto/camada e não podem ser presumidas. Nenhuma escrita na fonte.


## 32. Vigésima primeira rodada — auditoria dos índices hebraico e grego

Foram lidos os índices lexicais hebraico e grego. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HEBREW_GREEK_INDEX_AUDIT_2026-12-21.md` (commit `c9ffb375e44d1a7cf3aed4338dd213d3bea05767`). O índice grego mistura referências do AT na seção NT para πνεῦμα e duplica a família ἀνακαίνωσις/ἀνακαινόω com transliteração errada. Recomendadas correções no fluxo editorial da fonte. Nenhuma escrita na fonte.


## 33. Vigésima segunda rodada — modelos de referência TE/TD/FE

Foram lidos MODELO_TEOLOGICO_ESPIRITUAL, MODELO_TERAPEUTICO_DEVOCIONAL, MODELO_FOCADO_ESPIRITUALIDADE e FLUXO_DE_PRODUCAO. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_STUDY_REFERENCE_MODELS_REVIEW_2026-12-21.md` (commit `c3e7c56d80a733e931867a5874577ecce9aab169`). Não foi identificado conflito substantivo com a especificação v0.1.2; os modelos de referência são sínteses, enquanto templates e especificação contêm detalhes operacionais. Nenhuma escrita na fonte.


## 34. Vigésima terceira rodada — minutas de governança editorial e publicação

Foram lidos PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_DRAFTS_REVIEW_2026-12-21.md` (commit `9cd5aa0a3553cd64fa56798a6e7f827e4e6c30b9`). Os três permanecem EM_REVISAO; versões históricas aprovadas continuam válidas. Coerência geral confirmada, sem promoção de minuta a norma. Nenhuma escrita na fonte.


## 35. Vigésima quarta rodada — fontes históricas SRC

Foram lidas SRC-002, SRC-004, SRC-005, SRC-008, SRC-009 e SRC-010; SRC-006 permaneceu deliberadamente não lida/restrita. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HISTORICAL_SOURCES_SRC002_004_005_008_010_REVIEW_2026-12-21.md` (commit `1c3f46cc8467eb66abfe24dd5dd961d1628528b2`). SRC-005 é manuscrito histórico não aprovado, com claims técnicos sem bibliografia e dependência de revisão pelo TE atual. SRC-008/009/010 sustentam princípios editoriais incorporados em PDD 2.0 EM_REVISAO, não aprovam texto por si sós. SRC-006 permanece restrito. Nenhuma escrita na fonte.


## 36. Vigésima quinta rodada — PDD e Documento Mestre 1.0 históricos

Foram lidas as transcrições do PDD aprovado de 15/12/2026, Documento Mestre 1.0 e quadros complementares. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HISTORICAL_PDD_DM1_REVIEW_2026-12-21.md` (commit `9daa04ce14798d1abf4df5acf61d412ece59e5fc`). PDD/DM1 permanecem fontes históricas aprovadas em seus escopos; a arquitetura posterior TE/TD/FE foi formalizada depois e não deve ser retroprojetada sobre o DM1. Nenhuma escrita na fonte.


## 37. Vigésima sexta rodada — Banco Mestre Central histórico

Foi lido `BANCO_MESTRE_CENTRAL_FONTE_HISTORICA.md` (v0.1.0, 18/12, base inicial em consolidação). Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_MASTER_REGISTER_HISTORICAL_REVIEW_2026-12-21.md` (commit `526ccd2122ee46f7f73465c039a07d1e2c83d732`). O status antigo do Salmo 23 está superado pelo texto aprovado posterior; a taxonomia antiga não deve ser mapeada automaticamente para TE/TD/FE. Nenhuma escrita na fonte.


## 38. Vigésima sétima rodada — status, backup e Plano Mestre

Foram lidas políticas de status/versionamento e backup, Plano Mestre, Status dos Documentos e Registro de Migração Canônica. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_STATUS_BACKUP_REVIEW_2026-12-21.md` (commit `5925538d7be5abe509b615701834fd203569e76d`). Achados: quadro de status ainda declara especificação v0.1.1 EM_REVISAO, embora DEC-006 aprove v0.1.2; Plano Mestre seção 11 contém pendência histórica superada sobre TE dos Salmos; política de template confirma `status: TEMPLATE` e RASCUNHO apenas ao instanciar. Nenhuma escrita na fonte.


## 39. Vigésima oitava rodada — guias GPT e pacote consolidado

Foram auditados Guia Mestre, Guia Operacional, README do pacote e Pacote Completo contra spec v0.1.2/DEC-006. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GPT_GUIDES_AND_PACKAGE_AUDIT_2026-12-21.md` (commit `8b6fc4a4685f945aeb7c332fdb24d1619fea57c5`). Achados: versão do Guia Mestre 1.0.2 vs histórico 1.0.3; dependência FE→TE ainda aparece em trechos antigos; Guia Operacional e pacote consolidado permanecem v0.1.1 com especificação embutida v0.1.1 EM_REVISAO, em conflito com spec standalone v0.1.2 APROVADA. Pacote para GPT não deve ser tratado como final. Nenhuma escrita na fonte.


## 40. Registro consolidado de remediação documental da fonte

Criado `docs/audits/HNK_MAV_SOURCE_DOCUMENT_REMEDIATION_REGISTER_2026-12-21.md` (commit `1839305486c1eb07f116b8b66e2d6ee0b5468e42`). Consolida achados das rodadas 14/21/27/28 sobre status da especificação, cadeia FE, versões/guias/pacote GPT, README/Plano Mestre/TEMPLATE_TE e índice grego. Nenhuma correção foi aplicada no repositório-fonte.


## 41. Vigésima nona rodada — auditoria crítica de Esdras 7:12–26

A fonte avançou dois commits até `25de5d461c4d089c0dda08e3cebf410c45a4c31f`, com auditoria crítica no piloto aramaico e índice. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_CRITICAL_AUDIT_EZRA_7_12_26_REVIEW_2026-12-21.md` (commit `268895267031ee2a73dc2cbb56ad8f7fbe217623`). Texto CAL conferido; verbetes individuais não abriram. TM/LXX em 7:25, Peshitta ܠܚܝ̈ܐ em 7:26, 1 Esdras e contexto aquemênida foram registrados com limites; crítica textual e edição Peshitta pendentes. Nenhuma escrita na fonte.
