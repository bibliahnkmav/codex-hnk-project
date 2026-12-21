# CODEX-HNK — Roteiro de 10 tarefas prioritárias

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Status:** ROTEIRO APROVADO PELO PROPRIETÁRIO (AS, 2026-12-21)
- **Escopo:** CODEX-HNK, com uso autorizado de fontes externas sob proveniência.
- **Regra:** nenhuma tarefa autoriza escrita em repositórios-fonte independentes.

## Fronteira vigente — correção aprovada em 2026-12-21

A Bíblia HNK-MAV permanece projeto independente e seu repositório original `bibliahnkmav/biblia-hnk-mav` deve permanecer intacto. O CODEX-HNK está autorizado e deve consultar, utilizar e incorporar materiais relevantes desse repositório em módulos e estruturas próprias, pela estratégia **modular**, não por espelhamento integral automático.

A decisão `DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md` supersede a regra anterior de exclusão total. Toda incorporação deve preservar autoria, status editorial, aprovação, proveniência (repo, caminho, commit SHA, blob SHA), direitos e histórico. Nenhum material é promovido automaticamente a cânone CODEX. Nenhuma escrita será realizada no repositório Bíblia HNK-MAV. HNK-KODE permanece projeto conectado e independente.

## As 10 tarefas prioritárias

### 1. Higienizar e corrigir a fronteira de escopo do CODEX-HNK
**Objetivo:** auditar os materiais do CODEX relacionados a projetos independentes, preservar o que deve ser referência externa com proveniência e retirar apenas o que não pertence ao escopo, sem tocar no repositório-fonte.
**Entregáveis:** inventário de arquivos e trechos, classificação de destino, registro da decisão de fronteira e plano de remediação com preservação de histórico.
**Critério de conclusão:** fronteiras, autoridade, fontes externas, direitos e proveniência estão explícitos; materiais anteriores foram reavaliados sem rollback indiscriminado; varredura integral possível e ambiguidades documentadas.

**Estado em 2026-12-21:** EM ANDAMENTO. A remediação aprovada de produto, Portal, catálogo e contratos foi executada sob o entendimento anterior de exclusão total. A nova decisão modular exige reavaliar individualmente essas mudanças, preservando melhorias técnicas independentes. A árvore da Bíblia HNK-MAV foi consultada em modo somente leitura (160 caminhos, 135 arquivos, 25 diretórios; commit inicial `29c8ed7e97a867b9de629f0c161ffe212577a059`); a fonte avançou posteriormente para HEAD `84350a3b19ee9d7d256ed1eb5686d84127c3a83a` com dez commits de auditoria aramaica. A decisão e o inventário inicial foram registrados. Os quatro arquivos MAV anteriormente ambíguos foram lidos e classificados como corpus de pesquisa/propostas arquiteturais CODEX, preservados sem promoção automática. README, CHANGELOG, CONTRIBUTING e DEC-2026-12-20-006 foram consultados; a fonte não declara licença pública nos metadados e DEC-006 não concede direitos de reprodução/distribuição ao CODEX/Portal. Foi criado catálogo classificatório individual dos 135 arquivos (caminho, blob SHA, tamanho, classe funcional e estado preliminar), sem alegar leitura integral. Foram reavaliados Product Brief, First Journey, Portal, catálogo, admission design, runtime boundary e preflight. As quatro proibições absolutas em contrato de catálogo, design de admissão, fronteira de runtime e preflight foram corrigidas para permitir fonte modular com gates. Foi concluída uma primeira leitura substantiva de princípios editoriais, política de status/versões, quadro de status, DEC-003 a DEC-006, especificação TE/TD/FE v0.1.2, templates TE/TD/FE/FE-NA, textos e notas de status dos Salmos 23 e 91, README e CONTRIBUTING. O relatório está em `docs/sources/biblia-hnk-mav/SUBSTANTIVE_SOURCE_REVIEW_2026-12-21.md`. A leitura confirmou que os textos dos Salmos 23 e 91 estão aprovados, mas seus estudos TE/TD/FE oficiais permanecem NÃO_INICIADOS; FE-NA é modalidade contextual opcional; estudos históricos não podem ser promovidos automaticamente; direitos de terceiros bloqueiam reprodução não autorizada. Foram concluídas 23 rodadas substantivas de leitura no total: (a) Guia Mestre, Banco Mestre histórico, Plano Mestre e protocolo/checklist; (b) auditorias históricas dos Salmos 23/91; (c) protocolo e índices linguísticos hebraico, grego e aramaico, com análise das licenças dos recursos digitais. Foram registrados relatórios próprios em `docs/sources/biblia-hnk-mav/`. As rodadas identificaram conflitos temporais em documentos antigos (Plano Mestre sobre suposto TE do Salmo 23 em revisão; Banco Mestre Central histórico sobre ausência de texto final do Salmo 23), que devem ser preservados como históricos e não editados pelo CODEX. Os índices lexicais continuam preliminares: hebraico/grego em triagem e aramaico com extração piloto parcial. O PDD de 15/12/2026 e o Documento Mestre v1.0 são fontes históricas preservadas; o estudo-base do Salmo 23 é manuscrito histórico, não TE oficial. SRC-001 é estudo histórico do Salmo 91; SRC-005 é manuscrito/proposta, não FE; SRC-008 é discussão editorial histórica; SRC-006 permanece restrito; Banco Mestre histórico não foi migrado integralmente. Todos os SRC-001–010 têm classificação substantiva inicial, mas a revisão contextual de SRC-006 não foi feita e sua publicação integral segue bloqueada. Foi concluída uma nova fotografia da árvore CODEX: 3.185 entradas, 2.659 blobs e 526 diretórios, sem truncamento; a varredura de caminhos encontrou e classificou 17 caminhos com termos relacionados à Bíblia/MAV em `docs/audits/CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md`. A busca textual do conector retornou zero resultados não utilizáveis, portanto não comprova ausência de referências nos conteúdos. A reavaliação do catálogo/Portal foi registrada em `docs/audits/HNK_PRACTICE_MODULAR_BIBLE_INTEGRATION_REASSESSMENT_2026-12-21.md`. Foi corrigido o resíduo de `study_models` em `validation.ts` e acrescentado teste de rejeição; o workflow de catálogo run `50815082541` passou integralmente. O workflow Day 001 Web E2E run `50815081103` falhou na instalação com `ERR_PNPM_NO_LOCKFILE`; build e E2E não foram executados, e a causa exata permanece pendente apesar do lockfile versionado no commit. Permanecem pendentes a leitura substantiva das fontes originais/reconciliadas restantes fora do grupo SRC-001–010, a resolução de direitos para cópia de conteúdo, a decisão de produto/schema sobre domínio bíblico e TE/TD/FE, a revisão dos demais documentos alterados e a varredura integral do conteúdo dos 2.659 blobs CODEX. A fonte Bíblia HNK-MAV avançou 10 commits do HEAD `caa686a...` para `84350a3b19ee9d7d256ed1eb5686d84127c3a83a`, acrescentando auditorias de Esdras 7:16–19 e síntese de 7:12–19; o CODEX registrou o novo snapshot e relatório em `docs/sources/biblia-hnk-mav/SUBSTANTIVE_ARAMAIC_EZRA_7_16_19_REVIEW_2026-12-21.md`. As novas fichas conferem as linhas no CAL, mas verbetes individuais, gramática independente, BHS/BHQ, LXX crítica e Peshitta continuam pendentes. Nenhuma escrita foi realizada pelo CODEX no repositório-fonte. A especificação operacional TE/TD/FE v0.1.2 da fonte está APROVADA, mas a aprovação não inicia estudos nem concede direitos de reprodução ao CODEX/Portal/terceiros. Salmos 23 e 91 têm textos aprovados; TE, TD, FE e FE-NA permanecem NÃO_INICIADOS. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_GOVERNANCE_AND_PSALMS_23_91_REVIEW_2026-12-21.md`. A 14ª rodada confirmou a coerência dos templates e do esquema conceitual com TE → TD → FE oficial e FE-NA contextual, mas identificou status desatualizado no README de estudos e ambiguidade no corpo do TEMPLATE_TE. Relatório: `docs/sources/biblia-hnk-mav/SUBSTANTIVE_TEMPLATES_AND_SCHEMA_REVIEW_2026-12-21.md`. A varredura CODEX foi atualizada para 3.198 entradas (2.670 blobs, 528 diretórios) e 24 caminhos relacionados. A busca GitHub por sete expressões retornou zero resultados com `incomplete_results=true`, portanto não comprova ausência de referências; leitura integral dos blobs permanece pendente. A fonte avançou para HEAD `65359d58fdd5e4f6233c54ab3a5ce21adb7dd59d` com três commits e nova auditoria aramaica de Esdras 7:20–24; o CODEX registrou a proveniência em `SUBSTANTIVE_ARAMAIC_EZRA_7_20_24_REVIEW_2026-12-21.md`. A fonte avançou para HEAD `ebf18c5649818c041069682e9943c055e413b8cf` com auditoria de Esdras 7:25–26, completando a leitura preliminar do rescrito aramaico 7:12–26 no material consultado. Relatório: `SUBSTANTIVE_ARAMAIC_EZRA_7_25_26_REVIEW_2026-12-21.md`. A fonte avançou para HEAD `f716339ba22e9b01c0da817e9baea3031412f816` e publicou síntese integrada do rescrito aramaico Esdras 7:12–26; o CODEX registrou a análise em `SUBSTANTIVE_ARAMAIC_EZRA_7_12_26_SYNTHESIS_REVIEW_2026-12-21.md`. A 18ª rodada revalidou os contratos, produto, Portal e catálogo: a integração modular é permitida; não há conteúdo bíblico HNK-MAV no catálogo; domínio/schema TE/TD/FE permanecem decisões das Tarefas 4 e 8. Relatório: `docs/audits/CODEX_MODULAR_BIBLE_BOUNDARY_REVALIDATION_2026-12-21.md`. A 19ª rodada examinou as cinco matrizes contextuais hebraicas do OSHB/WLC v2.2 (Gênesis, Torá, históricos, poéticos e proféticos) para quatro lemas. Extrações são automatizadas e classificações preliminares; crítica textual e conferência morfológica seguem pendentes. Relatório: `SUBSTANTIVE_HEBREW_CONTEXT_MATRICES_REVIEW_2026-12-21.md`. A 20ª rodada revisou o protocolo textual e o registro de fontes digitais: corpora devem permanecer separados e licenças precisam ser avaliadas por texto/camada. Relatório: `SUBSTANTIVE_TEXTUAL_PROTOCOL_AND_CORPUS_RIGHTS_REVIEW_2026-12-21.md`. A 21ª rodada identificou inconsistências nos índices linguísticos: referências do AT listadas sob o corpus NT para πνεῦμα e duplicação/transliteração incorreta da família ἀνακαίνωσις/ἀνακαινόω. Relatório: `SUBSTANTIVE_HEBREW_GREEK_INDEX_AUDIT_2026-12-21.md`. Correções recomendadas na fonte, sem escrita pelo CODEX. A 22ª rodada confirmou alinhamento entre modelos de referência TE/TD/FE, fluxo oficial e especificação v0.1.2; FE-NA permanece modalidade contextual adicional. Relatório: `SUBSTANTIVE_STUDY_REFERENCE_MODELS_REVIEW_2026-12-21.md`. A 23ª rodada confirmou que PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0 permanecem minutas EM_REVISAO, coerentes entre si, sem substituir versões históricas aprovadas. Relatório: `SUBSTANTIVE_GOVERNANCE_DRAFTS_REVIEW_2026-12-21.md`. A tarefa 01 não está encerrada; a tarefa 02 não deve começar antes da conclusão formal.

### 2. Completar a recuperação e sincronização do histórico de conversas
**Objetivo:** revisar os chats disponíveis do projeto, confrontar cada decisão, proposta, aprovação, pendência e execução com os registros do repositório.
**Entregáveis:** índice de chats, registros individuais por conversa, matriz chat → decisão/arquivo/issue/commit e lista de lacunas.
**Critério de conclusão:** todo chat acessível foi inventariado; conversas não disponibilizadas integralmente ficam explicitamente marcadas como lacuna, sem reconstrução inventada.

### 3. Consolidar a governança e avaliar a evolução arquitetural V2
**Objetivo:** manter Constituição de Lucidez, mapa de autoridade, política de evidências, estados epistemológicos e registro de decisões coerentes; avaliar a proposta de arquitetura autoral CODEX-HNK V2 recuperada de conversa anterior.
**Escopo da proposta V2 a avaliar:** fundamentos HNK; matriz de cinco operações × cinco níveis inspirada estruturalmente no Liber KKK; vertentes e sistemas de conhecimento; matriz de compatibilidade teológica/espiritual; prioridade inicial de estudo de Evocação e Invocação; agentes HNK e dimensão astral-virtual. A matriz 5×5 e os demais elementos permanecem PROPOSTA, não cânone aprovado.
**Entregáveis:** índice central de decisões, glossário de estados, matriz de autoridade por domínio e dossiê de decisão da arquitetura V2.
**Critério de conclusão:** decisões aprovadas, propostas, implementadas, testadas, liberadas, adiadas e rejeitadas aparecem claramente separadas e rastreáveis; nenhuma proposta arquitetural é promovida sem AS explícito.

### 4. Auditar e estabilizar o núcleo canônico e os contratos
**Objetivo:** revisar contratos, schemas, registries, provenance, evidence, canon resolver, Lucidity e limites entre fonte, hipótese, evidência, decisão humana e cânone.
**Entregáveis:** matriz de integridade dos contratos, dependências, incompatibilidades, testes existentes e lacunas.
**Critério de conclusão:** contratos críticos têm versão, responsável, consumidores, validação automatizada e política de mudança documentados.

### 5. Fechar a arquitetura de linguagem, símbolos e correspondências
**Objetivo:** revisar HNK-KODE como projeto conectado e independente, além dos contratos de glifos, fonemas, correspondências, identidade visual e semântica que pertencem ao CODEX-HNK.
**Entregáveis:** mapa de interfaces e responsabilidades, inventário de correspondências e plano de compatibilidade versionada.
**Critério de conclusão:** o CODEX define apenas suas interfaces e autoridade; responsabilidades internas do HNK-KODE permanecem no projeto próprio.

### 6. Concluir a incubação e a revisão da vertente Espírita/Kardecista
**Objetivo:** revisar o charter, política de fontes, mapa doutrinário, registro de conceitos, dependências e questões reservadas ao proprietário, sem promover automaticamente drafts a cânone.
**Entregáveis:** revisão documental com proveniência, matriz de questões pendentes e propostas de decisão explícitas.
**Critério de conclusão:** cada ponto tem fonte, status e autoridade definidos; nenhuma decisão doutrinária é presumida a partir de texto reconstruído ou material publicado.

### 7. Validar o corpus kardecista e sua proveniência textual
**Objetivo:** avançar na verificação das cinco obras da Codificação, confrontando edições, originais franceses, traduções, bibliografia, variantes e referências de capítulo/item/questão.
**Entregáveis:** matriz obra/edição/testemunho, registro de variantes e relatório de referências verificadas e pendentes.
**Critério de conclusão:** afirmações e sínteses ficam ligadas a fontes identificáveis; divergências e incertezas permanecem visíveis.

### 8. Finalizar a especificação de produto do HNK Practice e do Portal
**Objetivo:** transformar os documentos de produto ainda em Draft em uma especificação revisável, definir a experiência ponta a ponta e avaliar fontes externas autorizadas, inclusive materiais Bíblia HNK-MAV quando pertinentes e aprovados para esse uso.
**Entregáveis:** Product Brief, jornada inicial, critérios de acessibilidade, privacidade, navegação, duração flexível e encerramento; política de conteúdo externo e proveniência.
**Critério de conclusão:** o proprietário aprova escopo e critérios antes da implementação; nenhum conteúdo externo é incorporado ao catálogo/runtime sem classificação, direitos, proveniência e aprovação de uso.

### 9. Implementar a base técnica de execução e continuidade
**Objetivo:** integrar o catálogo versionado ao QuestRuntime existente, implementar o adaptador IndexedDB genérico para QuestSnapshotStore e definir exportação/importação versionada de progresso não íntimo.
**Entregáveis:** implementação, migrações, tratamento de quota/corrupção/concorrência, retomada e testes.
**Critério de conclusão:** não existe segundo runtime; reflexões privadas continuam fora da persistência até que os gates do Vault sejam aprovados.

### 10. Executar QA completo e preparar a liberação controlada
**Objetivo:** validar tipos, build, testes unitários, integração, browser E2E, regressões, acessibilidade, privacidade, segurança e comportamento offline somente nos fluxos efetivamente testados.
**Entregáveis:** relatório por commit, comandos, ambiente, logs, resultados, defeitos, gates de release e plano de implantação.
**Critério de conclusão:** nenhuma capacidade é declarada pronta por inferência; aprovação, implementação, teste, implantação e operação permanecem estados distintos.

## Ordem recomendada

1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10.

As tarefas 6 e 7 podem avançar em paralelo após a governança e a proveniência estarem estabilizadas. A implementação de produto e runtime deve respeitar os gates das tarefas anteriores.

## Regras de execução

- Este roteiro foi aprovado pelo proprietário; cada etapa subsequente exige a aprovação correspondente.
- **AS** significa aprovação da etapa apresentada e autorização para avançar à próxima.
- **MS** significa MERGED, quando houver uma operação de merge autorizada.
- A preferência vigente é publicar diretamente em `main` quando houver autorização para a mudança específica; não abrir PR por padrão.
- Nenhum status será promovido sem evidência.
- Cada conversa material deve receber registro próprio e ser indexada.
- Não registrar segredos, credenciais, dados pessoais sensíveis ou conteúdo privado desnecessário.
- O repositório-fonte Bíblia HNK-MAV é somente leitura para o CODEX-HNK.
