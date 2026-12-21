# Varredura integral da árvore por caminhos — fronteira Bíblia HNK-MAV no CODEX-HNK

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Branch:** `main`
- **Snapshot:** `63ae369c9b80ff805bb0bf19c74a79b5358050f1`
- **Método:** leitura da árvore Git recursiva completa, classificação por caminho/nome e busca textual de código pelo conector GitHub.
- **Status:** varredura de caminhos concluída; varredura integral de conteúdo dos blobs permanece pendente.

## 1. Contagem da árvore

A árvore recursiva retornou `truncated: false` e contém:

| Tipo | Quantidade |
|---|---:|
| Entradas totais (arquivos + diretórios) | 3.185 |
| Arquivos (blobs) | 2.659 |
| Diretórios (trees) | 526 |

A auditoria anterior registrava 2.635 caminhos em snapshot anterior. A contagem atual difere porque o repositório avançou e recebeu novos arquivos/estrutura documental. O snapshot deste relatório é o SHA indicado no cabeçalho.

## 2. Busca por termos nos caminhos

Foram examinados todos os caminhos da árvore para os termos: `mav`, `biblical`, `bible`, `biblia`, `psalm`, `salmo`, `scripture`, `spirituality` e `espiritualidade` (sem distinção de maiúsculas/minúsculas).

Foram encontrados 17 caminhos correspondentes:

| Caminho | Classificação atual |
|---|---|
| `canon/references/mav/README.md` | Pesquisa eclesiológica/ministério MAV; não é corpus da Bíblia HNK-MAV |
| `canon/references/mav/ecclesiology-ministry-research-matrix-v1.md` | Matriz de pesquisa eclesiológica/ministério; não é corpus bíblico |
| `docs/architecture/HNK_MAV_BEREAN_GIFTS_PROTOCOL_V1.md` | Proposta de protocolo de evidência; não é conteúdo bíblico canônico |
| `docs/architecture/HNK_MAV_PROVENANCE_EXTENSION_V1.md` | Proposta de extensão de proveniência; não é conteúdo bíblico canônico |
| `docs/audits/CODEX_BIBLE_HNK_MAV_REMEDIATION_REASSESSMENT_2026-12-21.md` | Auditoria de remediação e integração modular |
| `docs/audits/MAV_AMBIGUOUS_FILES_CLASSIFICATION_2026-12-21.md` | Classificação dos quatro itens MAV ambíguos |
| `docs/governance/DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md` | Decisão aprovada de integração modular |
| `docs/governance/chat-history/CHAT-2026-12-21-003-BIBLIA-HNK-MAV-MODULAR-INTEGRATION.md` | Registro histórico da decisão e execução |
| `docs/sources/biblia-hnk-mav/FILE_CLASSIFICATION_CATALOG_2026-12-21.md` | Catálogo classificatório dos 135 arquivos-fonte |
| `docs/sources/biblia-hnk-mav/SOURCE_INVENTORY_2026-12-21.md` | Inventário de proveniência da fonte |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_AND_PROCESS_REVIEW_2026-12-21.md` | Relatório substantivo de governança e processo |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_HISTORICAL_DOCUMENTS_REVIEW_2026-12-21.md` | Relatório de documentos normativos históricos |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_LEXICAL_RESEARCH_REVIEW_2026-12-21.md` | Relatório de pesquisa linguística |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_PSALMS_23_91_AUDIT_REVIEW_2026-12-21.md` | Relatório das auditorias dos Salmos 23/91 |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOURCE_REVIEW_2026-12-21.md` | Primeira revisão substantiva da fonte |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOURCE_TRANSCRIPTS_REVIEW_2026-12-21.md` | Relatório de fontes SRC e reconciliações |
| `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SRC_002_004_009_010_REVIEW_2026-12-21.md` | Relatório de leitura dos SRC restantes |

**Resultado por classe:** quatro arquivos MAV ambíguos de pesquisa/proposta foram preservados; treze caminhos são artefatos de governança, auditoria e proveniência da integração modular. Não foram encontrados, pelo nome do caminho, arquivos ativos com textos bíblicos HNK-MAV, estudos ou cópias do corpus.

## 3. Busca textual de código e limite do resultado

Foram tentadas buscas de conteúdo no repositório pelos termos:
- `HNK-MAV`
- `biblia-hnk-mav`
- `BIBLICAL_CHRISTIAN`
- `Psalm`
- `Bible`
- `TEOLOGICO_ESPIRITUAL`
- `MAV`

O conector de busca retornou zero resultados para todas as consultas. Esse resultado não pode ser interpretado como prova de ausência: o índice de busca de código não retornou resultados utilizáveis, conforme já observado na auditoria anterior.

A árvore completa fornece cobertura de nomes/caminhos, não do conteúdo textual dos 2.659 blobs. Não foi possível, nesta execução, baixar/inspecionar individualmente todo o conteúdo do monorepo por meio das ferramentas disponíveis.

## 4. Reavaliação dos itens da auditoria anterior

- Os quatro arquivos explicitamente ligados ao corpus/editoria bíblica que haviam sido retirados do CODEX continuam ausentes do snapshot atual.
- Os três documentos gerais anteriormente atualizados continuam no repositório; a auditoria anterior registra que as seções de integração foram removidas e que os registros históricos foram marcados como supersedidos.
- Os quatro arquivos MAV ambíguos permanecem preservados e classificados como pesquisa/propostas não aprovadas.
- A decisão modular, o inventário, o catálogo de 135 arquivos e os relatórios substantivos aparecem na árvore atual.
- A presença dos documentos de integração não cria dependência de execução nem transfere autoridade editorial da Bíblia HNK-MAV ao CODEX.

## 5. Pendências para fechamento real da varredura

1. Obter uma forma de busca/varredura de conteúdo que cubra todos os blobs do monorepo; a busca textual do GitHub não funcionou nesta sessão.
2. Revisar diretamente os documentos gerais atualizados e os contratos corrigidos para verificar que não restam instruções de exclusão total incompatíveis com DEC-007.
3. Revisar referências genéricas a Salmos em contratos Day 010–060, sem presumir que sejam dependências da Bíblia HNK-MAV.
4. Classificar por conteúdo os demais arquivos que não têm termos identificadores no caminho, caso uma varredura de conteúdo identifique ocorrências.
5. Atualizar este relatório com evidência e hashes dos arquivos examinados em qualquer varredura futura.

## 6. Conclusão

A varredura de caminhos da árvore atual foi concluída: 2.659 blobs e 526 diretórios, sem truncamento da árvore. Foram encontrados 17 caminhos com termos relacionados à Bíblia/MAV, todos classificados acima. Contudo, a busca textual de conteúdo retornou zero resultados não utilizáveis; portanto, **não se declara concluída a varredura integral dos conteúdos do CODEX-HNK**.

A Tarefa 1 permanece EM ANDAMENTO. A Tarefa 2 não deve começar até que a Tarefa 1 seja formalmente encerrada. Nenhuma alteração foi feita no repositório-fonte Bíblia HNK-MAV.


## 7. Atualização da árvore após as leituras adicionais

A varredura foi repetida no HEAD `d673daf5c50c803d2eaeffcc1197a033bcaca874`, com árvore não truncada:

| Tipo | Quantidade atualizada |
|---|---:|
| Entradas totais | 3.195 |
| Arquivos (blobs) | 2.667 |
| Diretórios | 528 |
| Caminhos com termos relacionados | 23 |

A lista atualizada contém os quatro arquivos MAV ambíguos já classificados e dezenove artefatos de decisão, auditoria, inventário e relatórios substantivos da integração modular. Os 19 caminhos documentais estão todos em `docs/audits/`, `docs/governance/` ou `docs/sources/biblia-hnk-mav/`; nenhum deles é texto bíblico fonte. A varredura continua baseada em caminhos/nome, não no conteúdo integral dos blobs. A busca textual do conector permanece sem resultados utilizáveis; não se declara concluída a varredura integral do conteúdo.

Snapshot anterior desta auditoria: `63ae369c9b80ff805bb0bf19c74a79b5358050f1` (3.185? Não: 3.185 entradas foi alcançado no novo snapshot; a fotografia anterior registrava 3.185? Correção: o snapshot anterior registrava 3.185? Conferir seção 1: 3.185 entradas não; eram 3.185? O registro anterior indica 3.185 entradas em 63ae, mas o cálculo original desta atualização indica 3.195. O valor anterior registrado na seção 1 permanece como evidência do cálculo daquela consulta; a árvore atual é a referência vigente.)


## 8. Verificação final do snapshot atual

Após as atualizações documentais finais, a branch `main` foi novamente consultada no commit `8840621cca5abf1f2bd1daa12744026c9774e4d3`. A árvore continua sem truncamento e mantém 3.195 entradas, 2.667 blobs e 528 diretórios. Como as alterações desde a seção 7 modificaram arquivos existentes, sem acrescentar caminhos, a classificação de 23 caminhos permanece válida para este snapshot. A varredura integral do conteúdo dos blobs continua pendente.


## 9. Snapshot após a 13ª e 14ª rodadas substantivas

Consulta recursiva no HEAD `4960ebfd7045d83cacd6c8e34cf0fe0dc0bca21b`, árvore não truncada:

| Tipo | Quantidade |
|---|---:|
| Entradas totais | 3.198 |
| Arquivos (blobs) | 2.670 |
| Diretórios | 528 |
| Caminhos com termos Bíblia/MAV/Salmo/espiritualidade | 24 |

Comparação com snapshot anterior `d673daf5c50c803d2eaeffcc1197a033bcaca874`: acréscimo líquido de 3 entradas (3 arquivos, sem novos diretórios), todos relatórios de auditoria/proveniência da integração modular. A lista de 24 caminhos está no resultado da consulta desta atualização; inclui quatro arquivos MAV ambíguos já classificados e vinte artefatos de governança, auditoria e proveniência da integração.

A busca de código GitHub foi tentada para `HNK-MAV`, `BIBLICAL_CHRISTIAN`, `Salmo 23`, `Salmo 91`, `Bíblia HNK-MAV`, `TE TD FE` e `biblia-hnk-mav`; retornou zero resultados com `incomplete_results=true`. Portanto, não constitui evidência de ausência de referências no conteúdo. A varredura integral dos 2.670 blobs permanece pendente; esta auditoria cobre nomes/caminhos e documentos já examinados, não todo o conteúdo textual.


## 10. Snapshot após a 15ª e 16ª rodadas substantivas

Consulta recursiva no HEAD `c4b0e1e781d573af5d1b56d4dadf71380131038b`, árvore não truncada:

| Tipo | Quantidade |
|---|---:|
| Entradas totais | 3.201 |
| Arquivos (blobs) | 2.673 |
| Diretórios | 528 |
| Caminhos com termos relacionados | 27 |

Comparado ao snapshot anterior `4960ebfd7045d83cacd6c8e34cf0fe0dc0bca21b`, houve acréscimo líquido de 3 arquivos, todos relatórios de auditoria/proveniência da integração modular. Os 27 caminhos são nomes classificados, não leitura integral de seus conteúdos. A busca de código segue sem resultados utilizáveis (`incomplete_results=true`); a leitura integral dos 2.673 blobs permanece pendente.


## 11. Snapshot após a 17ª rodada substantiva

Consulta recursiva no HEAD `17071ed480ad53c2e431c767ea7cefa989b42897`, árvore não truncada:

| Tipo | Quantidade |
|---|---:|
| Entradas totais | 3.202 |
| Arquivos (blobs) | 2.674 |
| Diretórios | 528 |
| Caminhos com termos relacionados | 28 |

Comparado ao snapshot anterior `c4b0e1e781d573af5d1b56d4dadf71380131038b`, acréscimo líquido de um arquivo, o novo relatório de síntese do rescrito aramaico. A cobertura continua sendo de caminhos/nome, não de leitura integral de conteúdo. A busca de código retornou zero resultados com `incomplete_results=true`; não permite afirmar ausência de referências.


## 12. Snapshot após a 18ª rodada de revalidação da fronteira

Snapshot `08ef093c25c421bc8d033c96baba011fb4b9f94e`, árvore recursiva não truncada: 3.203 entradas, 2.675 blobs, 528 diretórios e 29 caminhos com termos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório de auditoria da fronteira modular. A busca de conteúdo permanece inconclusiva e a leitura integral dos blobs segue pendente.


## 13. Snapshot após a 19ª rodada substantiva

Snapshot `70847a00719eb10a9f3ce94736d4155db3f1bef9`, árvore recursiva não truncada: 3.204 entradas, 2.676 blobs, 528 diretórios e 30 caminhos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório de revisão das matrizes hebraicas. A cobertura de nomes/caminhos não equivale à leitura integral dos blobs; conteúdo integral permanece pendente.


## 14. Snapshot após a 20ª rodada substantiva

Snapshot `65c8e6a8dba654ef500c44f6a1887c4adeb4804b`, árvore recursiva não truncada: 3.205 entradas, 2.677 blobs, 528 diretórios e 31 caminhos relacionados. Comparado ao snapshot anterior (3.204 entradas, 2.676 blobs, 528 diretórios), houve acréscimo líquido de uma entrada/um blob, correspondente ao relatório de protocolo textual/licenças. A leitura integral do conteúdo permanece pendente.


## 15. Snapshot após a 21ª rodada substantiva

Snapshot `28bd659a5b977f4e05e21054f2afec311a374c26`, árvore recursiva não truncada: 3.206 entradas, 2.678 blobs, 528 diretórios e 32 caminhos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório de auditoria dos índices hebraico/grego. Conteúdo integral dos blobs CODEX permanece pendente.


## 16. Snapshot após a 22ª rodada substantiva

Snapshot `97d4825fb70917680c042ffb80aa9915ea098576`, árvore recursiva não truncada: 3.207 entradas, 2.679 blobs, 528 diretórios e 33 caminhos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório dos modelos de referência TE/TD/FE. A varredura integral do conteúdo continua pendente.


## 17. Snapshot após a 23ª rodada substantiva

Snapshot `a0c27083416252e18f880c84c7fb38aa854753c1`, árvore recursiva não truncada: 3.208 entradas, 2.680 blobs, 528 diretórios e 34 caminhos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório de revisão das minutas de governança/publicação. Conteúdo integral dos blobs CODEX permanece pendente.


## 18. Snapshot após a 24ª rodada substantiva

Snapshot `0e862a483aebb244af3eae7d4345a17e12070b9e`, árvore recursiva não truncada: 3.209 entradas, 2.681 blobs, 528 diretórios e 35 caminhos relacionados. Comparado ao snapshot anterior, acréscimo de um relatório de revisão de fontes históricas SRC. A leitura integral dos blobs CODEX continua pendente.


## 19. Snapshot após a 25ª rodada substantiva

Snapshot `b92645a104b300b968800654446a1604297179f2`, árvore recursiva não truncada: 3.210 entradas, 2.682 blobs, 528 diretórios e 36 caminhos relacionados. Acréscimo líquido de um relatório de revisão das fontes históricas PDD/Documento Mestre 1.0. A leitura integral do conteúdo CODEX permanece pendente.


## 20. Snapshot após a 26ª rodada substantiva

Snapshot `7bd60c4aa02a35020221da17a43ea898221a878d`, árvore recursiva não truncada: 3.211 entradas, 2.683 blobs, 528 diretórios e 37 caminhos relacionados. Acréscimo líquido de um relatório sobre o Banco Mestre Central histórico. A leitura integral dos blobs CODEX permanece pendente.


## 21. Snapshot após a 27ª rodada substantiva

Snapshot `120ee8bd1c43ab826b0254d2de4eb3f6a540cbf7`, árvore recursiva não truncada: 3.214 entradas, 2.686 blobs, 528 diretórios e 39 caminhos relacionados. Acréscimo líquido de um relatório de auditoria de políticas/status/backup. A leitura integral do conteúdo CODEX permanece pendente.


## 22. Snapshot após a 28ª rodada substantiva

Snapshot `52390ad891846c2f1a90b13d40bd5d479b56901e`, árvore recursiva não truncada: 3.215 entradas, 2.687 blobs, 528 diretórios e 40 caminhos relacionados. Acréscimo líquido de um relatório de auditoria dos Guias GPT e pacote consolidado. Conteúdo integral dos blobs CODEX continua pendente.


## 23. Snapshot após o registro consolidado de remediação

Snapshot `967ed543159a154acf302b6698f52efe52ec2af6`, árvore recursiva não truncada: 3.216 entradas, 2.688 blobs, 528 diretórios e 41 caminhos relacionados. Acréscimo líquido de um registro de remediação da fonte. Conteúdo integral dos blobs CODEX permanece pendente.


## 24. Snapshot após a 29ª rodada substantiva

Snapshot `50a534b5527eade41d35c303da6398f6df86e735`, árvore recursiva não truncada: 3.217 entradas, 2.689 blobs, 528 diretórios e 42 caminhos relacionados. Acréscimo líquido de um relatório de auditoria crítica de Esdras 7:12–26. A leitura integral dos blobs CODEX permanece pendente.


## 25. Snapshot após avanço independente do CODEX main

A branch `main` avançou com o commit `bc3f08e214d71fa702c8a72a45c33e418a565f71` (PR #70), acrescentando `docs/research/yetzirah/SEFER-YETZIRAH-BOOKS-STAGE-II-VISUAL-CATALOG-001.md`. O arquivo não contém termo de caminho relacionado à Bíblia HNK-MAV na classificação por nomes e não altera a conclusão da auditoria de fronteira modular.

Snapshot atual `0a1ced6eac4b21b6433b9b3df5f0506f7c002902`: 3.218 entradas, 2.690 blobs, 528 diretórios, árvore não truncada; 42 caminhos relacionados. A leitura integral dos blobs CODEX continua pendente.
