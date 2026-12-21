# CODEX-HNK — Auditoria de fronteira de escopo: projetos independentes

- **Data:** 2026-12-21
- **Repositório auditado:** `bibliahnkmav/codex-hnk-project`
- **Branch:** `main`
- **Base examinada:** `e6fcf889ed20ed373621627932c511f8c9dc078e`
- **Status:** AUDITORIA DIRECIONADA CONCLUÍDA; REMEDIAÇÃO PARCIAL EXECUTADA; VARREDURA INTEGRAL E ESCOPO RESIDUAL PENDENTES
- **Autoridade:** determinação expressa do proprietário, registrada em conversa de 2026-12-21.

## 1. Determinação vigente do proprietário

A Bíblia HNK-MAV é um projeto inteiramente independente. Seu conteúdo, desenvolvimento editorial, estudos, decisões, manutenção e operação não serão realizados no CODEX-HNK. O CODEX-HNK não modificará o repositório independente da Bíblia HNK-MAV.

Esta determinação substitui qualquer entendimento anterior no CODEX-HNK que previsse registro de conteúdo bíblico, integração editorial, sincronização, auditoria de estudos bíblicos, admissão de textos bíblicos no Portal ou manutenção do repositório da Bíblia.

Este documento existe exclusivamente para registrar a fronteira negativa de escopo e orientar a retirada de materiais que contrariem essa fronteira. Não constitui trabalho sobre a Bíblia HNK-MAV, não autoriza consulta ou alteração de seu repositório e não cria integração.

## 2. Método e limite da auditoria

Foram examinados:
- árvore recursiva da branch `main`;
- todos os caminhos cujo nome contém `mav`, `biblical`, `bible` ou `biblia`;
- conteúdo integral dos documentos dedicados encontrados;
- README, hierarquia do sistema, mapa de autoridade, governança do repositório e registro de decisões;
- materiais de contexto enviados pelo proprietário, especialmente a regra de separação dos três projetos.

A auditoria é documental e direcionada. Não declara ter feito uma leitura linha a linha de todos os arquivos do monorepo. A pesquisa textual automática pelo GitHub não retornou resultados utilizáveis; por isso, as ocorrências listadas abaixo foram confirmadas por inspeção direta dos arquivos identificados. Uma varredura integral de conteúdo ainda será necessária antes da remoção final de todas as referências residuais.

## 3. Materiais que tratam explicitamente da Bíblia HNK-MAV ou de sua integração

Os itens abaixo não devem continuar como documentos ativos de trabalho do CODEX-HNK:

| Caminho atual | Conteúdo identificado | Disposição recomendada |
|---|---|---|
| `docs/architecture/HNK_BIBLICAL_SOURCE_AND_TRANSLATION_BOUNDARY_V1.md` | Contrato de fonte bíblica HNK-MAV e tradução HNK-KODE | Remover do conjunto ativo do CODEX; não substituir por contrato de integração |
| `docs/content/HNK_MAV_SOURCE_AUDIT_FOR_PRACTICE_V0.md` | Auditoria de textos bíblicos para HNK Practice | Retirar |
| `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md` | Elegibilidade de Salmos para catálogo/Portal | Retirar |
| `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md` | Revisão cruzada de estudos bíblicos TE/TD/FE | Retirar |
| `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` | Seção final sobre fonte bíblica HNK-MAV e tradução HNK-KODE | Remover a seção de integração bíblica; preservar somente a hierarquia CODEX/HNK-KODE/HNK-VERSE não relacionada à Bíblia |
| `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` | Seção final que registra a Bíblia HNK-MAV como fonte bíblica oficial do HNK | Remover a seção de integração bíblica; preservar as autoridades não relacionadas à Bíblia |
| `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md` | Seções e decisões recuperadas sobre fonte bíblica, integração, estudos e admissão | Substituir o conteúdo operacional por registro de que essas propostas/entendimentos foram excluídos do escopo; não manter instruções de integração |

A retirada recomendada deve ocorrer somente no CODEX-HNK. Nenhuma operação deve ser executada no repositório independente da Bíblia.

## 4. Materiais MAV cuja relação precisa ser esclarecida

Os arquivos abaixo mencionam MAV, mas a inspeção não permite concluir que sejam materiais editoriais da Bíblia HNK-MAV. Eles aparentam tratar de pesquisa eclesiológica/ministério e de protocolos de evidência:

| Caminho | Achado | Estado |
|---|---|---|
| `canon/references/mav/README.md` | Namespace de pesquisa MAV/TW sobre eclesiologia e ministério | REVISÃO DE ESCOPO PENDENTE |
| `canon/references/mav/ecclesiology-ministry-research-matrix-v1.md` | Matriz de pesquisa eclesiológica e ministerial | REVISÃO DE ESCOPO PENDENTE |
| `docs/architecture/HNK_MAV_BEREAN_GIFTS_PROTOCOL_V1.md` | Protocolo de evidência sobre dons/percepção, com referências a MAV | REVISÃO DE ESCOPO PENDENTE |
| `docs/architecture/HNK_MAV_PROVENANCE_EXTENSION_V1.md` | Extensão de proveniência para testemunhos/interpretações TW e definições HNK | REVISÃO DE ESCOPO PENDENTE |

Não serão removidos automaticamente. A sigla MAV pode referir-se a pesquisa ministerial/legada, e não necessariamente ao projeto editorial da Bíblia. A classificação exige confirmação do proprietário ou evidência documental inequívoca.

## 5. Referências em documentos gerais

Além dos documentos dedicados, foram confirmadas referências em:
- `README.md` — a direção de HNK Practice e seus materiais de produto ainda precisam ser avaliados para excluir pressupostos de conteúdo bíblico;
- `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` — seção bíblica identificada acima;
- `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` — seção bíblica identificada acima;
- `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md` — decisões e registros de integração identificados acima.

A auditoria ampliada deverá revisar também Product Brief, First Journey, catálogo, contratos de admissão, dados de Portal, testes e documentação histórica que eventualmente pressuponham conteúdo bíblico no CODEX.

## 6. Efeito sobre HNK Practice e Portal

A experiência HNK Practice e o Portal podem continuar como produtos do CODEX-HNK, mas não poderão incluir:
- textos bíblicos da Bíblia HNK-MAV;
- estudos bíblicos produzidos no projeto independente;
- tarefas de produção/revisão editorial bíblica;
- importação, sincronização ou cópia de conteúdo da Bíblia;
- contratos que pressuponham admissão ou distribuição desses materiais.

O escopo futuro de práticas deverá ser definido com conteúdos e domínios que pertençam legitimamente ao CODEX-HNK, respeitando suas próprias fontes e aprovações. Esta auditoria não decide quais conteúdos substitutos serão adotados.

## 7. Contexto arquitetural recuperado de conversas anteriores

Foi recuperada a proposta `CODEX_HNK_ARCHITECTURE_EVOLUTION_V2.md`, baseada no estudo estrutural das cinco operações e cinco níveis apresentados no *Liber KKK*, com arquitetura HNK autoral, fundamentos, vertentes e critérios de compatibilidade teológica/espiritual.

A proposta permanece **NÃO APROVADA**. Deve ser analisada como possível etapa de evolução da arquitetura geral do CODEX, sem importar automaticamente pressupostos de Peter J. Carroll e sem transformar a matriz 5×5 em cânone antes de decisão expressa do proprietário.

Também foi recuperada a determinação de que:
- CODEX-HNK é o repositório principal do projeto HNK;
- HNK-KODE é um projeto independente conectado;
- Bíblia HNK-MAV é projeto externo, autônomo e não é domínio ou módulo do CODEX;
- a vertente Espírita/Kardecista pertence ao âmbito de avaliação do CODEX, com fontes e identidade próprias.

## 8. Plano de remediação proposto

1. Fazer varredura textual integral da branch `main` para localizar referências residuais à Bíblia HNK-MAV, seus estudos, textos, direitos, integração e tradução.
2. Apresentar inventário completo de arquivos e trechos afetados.
3. Obter confirmação do proprietário para a classificação dos quatro materiais MAV ambíguos da seção 4.
4. Remover do conjunto ativo os sete materiais explicitamente relacionados à Bíblia e atualizar os documentos gerais afetados.
5. Ajustar catálogo, Portal, Product Brief, First Journey e testes para não esperar conteúdo bíblico externo.
6. Manter apenas este registro de fronteira, sem conteúdo bíblico, como evidência da exclusão de escopo.
7. Verificar que nenhuma ação foi executada no repositório independente da Bíblia HNK-MAV.

## 9. Estado da tarefa 01

- Auditoria direcionada da árvore e documentos dedicados: **CONCLUÍDA**.
- Inventário inicial de materiais explícitos: **CONCLUÍDO**.
- Classificação dos materiais MAV ambíguos: **PENDENTE**.
- Varredura textual integral do monorepo: **PENDENTE**; foram examinados 2.637 caminhos da árvore e feita leitura direcionada de 15 arquivos relevantes, não leitura integral dos blobs do monorepo.
- Remediação do conjunto inicial de sete itens: **PARCIALMENTE EXECUTADA** conforme aprovação AS de 2026-12-21; quatro documentos removidos do CODEX e três seções/trechos gerais atualizados.
- Referências residuais adicionais encontradas em documentos de produto, contratos de catálogo, código e testes: **PENDENTES DE DELIMITAÇÃO E APROVAÇÃO ESPECÍFICA**.
- Alterações no repositório da Bíblia HNK-MAV: **NENHUMA; PROIBIDAS PELO ESCOPO VIGENTE**.

## 10. Evidência da auditoria

HEAD examinado: `e6fcf889ed20ed373621627932c511f8c9dc078e`.

Blobs examinados diretamente:
- `canon/references/mav/README.md`: `2474b7208ef4a1381fe9c55a777e6cfd1faa4982`
- `docs/architecture/HNK_BIBLICAL_SOURCE_AND_TRANSLATION_BOUNDARY_V1.md`: `c8b575dcafd0d7bbb8e973ebabd72d8687798f3d`
- `docs/architecture/HNK_MAV_BEREAN_GIFTS_PROTOCOL_V1.md`: `69466dd389f1fb5b88cfd1011c6a6135c9026e7a`
- `docs/architecture/HNK_MAV_PROVENANCE_EXTENSION_V1.md`: `fb73123e2a6bdc705050b627d829bbe239684b5b`
- `docs/content/HNK_MAV_SOURCE_AUDIT_FOR_PRACTICE_V0.md`: `3f5058f5e1ee75d1cb344a1aacd7ee30d31977e4`
- `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md`: `33e4ce12a2ed4407b12f9ce4ef253a7558e27644`
- `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md`: `00dd2c866c1e0c0e75f161fc7951b4d343984fda`
- `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md`: `d224123ee52c107b7e8fa02119664a1c62520e11`
- `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md`: `8d5a47a894818360fdf8ff3b56b7f4dda4ddfbb0`

Nenhuma edição ou exclusão dos arquivos acima foi realizada nesta etapa.


## 11. Execução autorizada e achados adicionais — 2026-12-21

O proprietário respondeu **AS** ao plano de remediação dos sete itens explicitamente listados na seção 3. A execução ocorreu somente no repositório CODEX-HNK.

### 11.1 Quatro documentos retirados do CODEX-HNK

- `docs/architecture/HNK_BIBLICAL_SOURCE_AND_TRANSLATION_BOUNDARY_V1.md`
- `docs/content/HNK_MAV_SOURCE_AUDIT_FOR_PRACTICE_V0.md`
- `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md`
- `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md`

### 11.2 Três documentos gerais atualizados

- `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md`: removida a seção de integração bíblica, preservada a hierarquia geral CODEX/HNK-KODE/HNK-VERSE.
- `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md`: removida a seção que registrava a Bíblia como fonte oficial do HNK, preservado o restante do mapa de autoridades.
- `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md`: §3 substituída pela determinação atual de independência; registros antigos permanecem apenas como histórico explicitamente supersedido, sem valor de instrução operacional.

### 11.3 Referências residuais adicionais identificadas na leitura direcionada

A leitura de 15 arquivos relevantes revelou que a integração não se limitava aos sete itens iniciais. Permanecem referências/estruturas a revisar, sem alteração nesta execução:

- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`: regras de admissão bíblica, modelos TE/TD/FE e vínculo de tradução.
- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`: requisitos HNK-MAV e exemplos de conteúdo bíblico.
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`: sequência bíblica e os três modelos HNK-MAV.
- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`: experiência de estudo bíblico e requisitos funcionais HNK-MAV.
- `packages/practice-catalog/src/admission.ts`, `packages/practice-catalog/src/types.ts` e `packages/practice-catalog/test/catalog.test.mjs`: domínio BIBLICAL_CHRISTIAN, referências HNK-MAV e testes de admissão.
- `apps/web/app/practice/catalog-data.ts`: fonte de dados do catálogo examinada; não apresentou ocorrência textual na leitura realizada.
- A árvore inclui ainda outros caminhos nomeados por tema bíblico que precisam de classificação por conteúdo, não apenas pelo nome.

Esses achados excedem os sete itens do plano aprovado. Não foram removidos nem alterados nesta execução. É necessário apresentar ao proprietário um plano complementar exato, especialmente porque retirar a vertente bíblica pode exigir redefinir o escopo do HNK Practice/Portal e seus contratos/testes sem afetar a vertente Espírita/Kardecista ou outras funções do CODEX.

### 11.4 Materiais ambíguos preservados

Os quatro arquivos MAV da seção 4 permanecem intactos e aguardam classificação do proprietário.

### 11.5 Evidência e limites

As quatro exclusões e três atualizações foram registradas em commits separados na branch `main`. A varredura textual integral de todos os blobs ainda não foi concluída; não se declara ausência de outras referências. Nenhuma operação foi executada no repositório independente `bibliahnkmav/biblia-hnk-mav`, e nenhuma operação nele é autorizada por esta remediação.


## 12. Remediação complementar aprovada — execução em 2026-12-21

O proprietário respondeu **AS** ao plano complementar. As alterações abaixo foram feitas exclusivamente no CODEX-HNK.

### 12.1 Produto e Portal

- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`: removidos estudo bíblico, os três modelos atribuídos ao projeto independente e os requisitos funcionais que dependiam deles. Permanecem espiritualidade cristã em sentido geral, estudo kardecista separado, reflexão, aprendizagem, desenvolvimento profissional e criação HNK.
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`: removida a escolha de estudo bíblico, a sequência de modelos HNK-MAV e o exemplo de prática baseado em passagem bíblica. Permanecem os demais caminhos e salvaguardas.
- `apps/web/app/practice/page.tsx`: removido o domínio de catálogo `BIBLICAL_CHRISTIAN` e a descrição de dependência da Bíblia HNK-MAV; mantidos os outros cinco domínios do Portal.
- `docs/implementation/HNK_PRACTICE_IMPLEMENTATION_PREFLIGHT_AND_PORTAL_SHELL_V0.md`: gate de conteúdo reescrito para exigir fontes governadas pelo CODEX-HNK e excluir dependências externas.

### 12.2 Contrato e implementação do catálogo

- `packages/practice-catalog/src/types.ts`: removido `BIBLICAL_CHRISTIAN`, os tipos dos três modelos de estudo e o campo `study_models`.
- `packages/practice-catalog/src/validation.ts`: removidas regras específicas de fonte HNK-MAV, tradução HNK-KODE e validação TE/TD/FE; preservada validação genérica de identidade imutável, direitos, runtime, privacidade e estrutura.
- `packages/practice-catalog/src/admission.ts`: removida a condição de admissão dependente dos três modelos HNK-MAV; permanecem as verificações genéricas de fonte, direitos, aprovação, renderização, runtime e segurança.
- `packages/practice-catalog/test/catalog.test.mjs`: substituída a fixture bíblica por fixture neutra do domínio Kardecista; removidos testes de dependência de fonte e modelos HNK-MAV; preservados testes genéricos de admissão, direitos, renderização, segurança, privacidade e estrutura.
- Schema do catálogo elevado de **2.0.0 para 3.0.0**, pois a retirada de domínio e campos é incompatível com consumidores que esperavam o contrato anterior. Não há registros ativos no catálogo que exijam migração; consumidores devem validar a nova versão.

### 12.3 Documentação técnica atualizada

- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`: reescrito como contrato genérico ativo, com exclusão explícita da dependência externa.
- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`: reescrito como desenho genérico ativo; regras e aprovações históricas de integração bíblica marcadas como supersedidas.
- `docs/architecture/HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`: removidos requisitos de modelos bíblicos e de fonte externa.
- `docs/architecture/HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md`: removida a orientação de tratar estudo bíblico como domínio genérico de Day.
- `docs/implementation/HNK_PRACTICE_FIRST_IMPLEMENTATION_SLICE_PLAN_V0.md`: substituído candidato de primeira prática bíblica por fixture neutra ou fonte governada pelo CODEX-HNK; atualizado o gate de domínio.
- `docs/implementation/HNK_PRACTICE_RUNTIME_TECHNICAL_AUDIT_V0.md`: generalizados os limites de conteúdo externo.
- `docs/audits/HNK_PRACTICE_ARCHITECTURE_CAPABILITIES_GAPS_MATRIX_V1_2026-12-20.md`: removida a dependência de conteúdo HNK-MAV na recomendação de implementação.
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`: removida também uma questão pendente que ainda citava os modelos HNK-MAV.

### 12.4 Materiais bíblicos editoriais retirados

Foram removidos do CODEX-HNK:
- `docs/content/PSALM_23_EDITORIAL_DELIBERATION_PROPOSAL_V0.md`;
- `docs/content/PSALM_23_PRELIMINARY_TEXTUAL_AUDIT_V0.md`.

Esses documentos eram materiais de deliberação/auditoria editorial do Salmo 23, relacionados diretamente ao projeto bíblico independente.

### 12.5 Testes e evidência CI

GitHub Actions:
- **HNK Practice catalog validation:** run [50799999521](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50799999521), commit `cc808e5e805c9ad9e2b0b57a97c5a21226f35f16` — **SUCCESS**. Passaram instalação da closure de dependências do catálogo, compilação do contrato de renderizadores, typecheck do catálogo, 12 testes unitários e typecheck da rota Portal.
- **Day 001 Web E2E:** run [50799999490](https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/50799999490) — **FAILURE** na etapa de instalação das dependências do workspace; build, Chromium e E2E foram ignorados. Esse bloqueio é anterior à execução dos testes do navegador e não foi atribuído às alterações do catálogo. Não se declara E2E aprovado.

### 12.6 Referências legadas preservadas para não ampliar a autorização

A inspeção dos contratos Day 010–060 encontrou campos de confirmação de oração/orientação associados a referências de Salmos. Esses campos não apontam para o repositório Bíblia HNK-MAV, não carregam texto HNK-MAV nem contêm os modelos editoriais removidos. São referências presentes em contratos de práticas CODEX já existentes.

Eles foram preservados nesta etapa para não alterar contratos Day e comportamento de práticas CODEX além do plano aprovado. Se a determinação do proprietário for remover também toda referência bíblica genérica de práticas CODEX, isso exigirá decisão específica sobre o escopo desses contratos e seus consumidores/testes.

### 12.7 Limites da varredura e pendências

- A pesquisa de código do GitHub não retornou resultados utilizáveis nesta sessão.
- Foram lidos diretamente os arquivos de produto, catálogo, Portal, contratos e auditorias identificados por nome e por dependência; a árvore atual contém 2.635 caminhos.
- Não foi possível realizar uma leitura integral dos blobs de todos os 2.635 arquivos. Portanto, a varredura textual integral continua **PENDENTE** e não se afirma ausência absoluta de referências residuais.
- Os quatro arquivos MAV ambíguos da seção 4 permanecem intactos, aguardando classificação do proprietário.
- Os registros de conversas e decisões antigas permanecem como histórico, com as integrações bíblicas claramente supersedidas, e não como instruções operacionais.
- Nenhuma operação foi realizada no repositório independente `bibliahnkmav/biblia-hnk-mav`.

## 13. Estado atualizado da tarefa 01

- Remediação dos sete itens inicialmente aprovados: **CONCLUÍDA**.
- Remediação complementar de produto, Portal, catálogo, contratos e documentos editoriais identificados: **EXECUTADA**.
- Validação automatizada do catálogo e da rota Portal: **PASSOU** no run identificado.
- E2E completo do Day 001: **NÃO VALIDADO**, bloqueado na instalação de dependências do workspace.
- Varredura integral de todos os blobs do monorepo: **PENDENTE**.
- Classificação dos quatro arquivos MAV ambíguos: **PENDENTE**.
- Classificação das referências genéricas de Salmos nos contratos Day: **PENDENTE DE DECISÃO, sem vínculo HNK-MAV identificado**.
- Alterações no repositório independente da Bíblia HNK-MAV: **NENHUMA; PERMANECEM FORA DO ESCOPO**.


## 14. Correção posterior de fronteira — integração modular aprovada em 2026-12-21

A determinação de exclusão total registrada nas seções anteriores foi **expressamente corrigida pelo proprietário**. A Bíblia HNK-MAV permanece independente, mas o CODEX-HNK pode e deve consultar, utilizar e incorporar materiais relevantes do repositório-fonte em módulos próprios, pela estratégia modular. Esta seção e a decisão `docs/governance/DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md` supersedem as afirmações anteriores de que consulta, uso e incorporação seriam proibidos.

### 14.1 Limite de repositório

O repositório `bibliahnkmav/biblia-hnk-mav` permanece somente leitura para o CODEX-HNK. Nenhuma escrita foi realizada nele. A separação de autoridade editorial permanece integral.

### 14.2 Inventário de fonte consultado

- Repositório: `bibliahnkmav/biblia-hnk-mav`.
- Branch: `main`.
- Commit: `29c8ed7e97a867b9de629f0c161ffe212577a059`.
- Árvore: 160 caminhos, 135 blobs, 25 diretórios.
- Amostras lidas diretamente: princípios editoriais consolidados, especificação TE/TD/FE e textos aprovados dos Salmos 23 e 91.
- Inventário inicial: `docs/sources/biblia-hnk-mav/SOURCE_INVENTORY_2026-12-21.md`.

### 14.3 Reavaliação necessária

A remediação anterior de Product Brief, First Journey, Portal, catálogo, contratos e documentos editoriais foi executada sob a determinação anterior. A nova decisão não reverte automaticamente essas mudanças. Cada arquivo deve ser reavaliado para decidir se:
- deve continuar genérico, mas aceitar fonte externa governada;
- deve receber referência modular à Bíblia HNK-MAV;
- deve preservar somente documentação metodológica/proveniência;
- deve permanecer excluído por não pertencer ao escopo do CODEX;
- exige gate específico de direitos, aprovação e publicação.

Os quatro arquivos MAV ambíguos também devem ser reclassificados, agora com consulta autorizada ao repositório-fonte.

### 14.4 Estado corrigido

- Exclusão total de consulta/uso/integração: **SUPERSEDIDA**.
- Independência e proibição de escrita no repositório Bíblia HNK-MAV: **VIGENTES**.
- Integração modular: **APROVADA**.
- Inventário da fonte: **INICIAL; classificação dos 135 blobs pendente**.
- Reavaliação das alterações anteriores no CODEX: **PENDENTE**.
- Tarefa 01: **EM ANDAMENTO**; não iniciar tarefa 02 até conclusão formal.

### 14.5 Classificação e direitos

Os quatro arquivos MAV ambíguos foram examinados e classificados em `docs/audits/MAV_AMBIGUOUS_FILES_CLASSIFICATION_2026-12-21.md`. Eles foram preservados como corpus de pesquisa MAV e propostas arquiteturais CODEX; não são cópias do conteúdo editorial do repositório Bíblia HNK-MAV.

A leitura de README, CHANGELOG, CONTRIBUTING e DEC-2026-12-20-006 do repositório-fonte revelou que os materiais de terceiros exigem autorização/licença compatível, os metadados do repositório não declaram licença pública e a decisão DEC-006 não concede direitos de reprodução/distribuição ao CODEX-HNK ou Portal. Até resolver direitos por componente, limitar a incorporação a referências, metadados, proveniência e análises originais; não copiar integralmente textos/estudos.


## 15. Nova fotografia da árvore e varredura de caminhos — 2026-12-21

A árvore recursiva atual foi consultada no snapshot `63ae369c9b80ff805bb0bf19c74a79b5358050f1`, com `truncated: false`: 3.185 entradas, sendo 2.659 blobs e 526 diretórios. A auditoria anterior registrava 2.635 caminhos em snapshot anterior; os números não são comparáveis sem considerar a evolução do repositório.

A varredura de caminhos por `mav|biblical|bible|biblia|psalm|salmo|scripture|spirituality|espiritualidade` encontrou 17 caminhos, todos classificados em `docs/audits/CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md`. Quatro são os arquivos MAV ambíguos já preservados; os demais são artefatos de decisão, inventário, auditoria e integração modular. Os quatro arquivos bíblicos/editoriais retirados continuam ausentes do snapshot atual.

A busca textual de conteúdo por sete termos retornou zero resultados não utilizáveis. Isso não comprova ausência de ocorrências. A leitura integral dos 2.659 blobs não foi realizada; a varredura de conteúdo permanece pendente. Tarefa 01 continua aberta e a tarefa 02 não pode começar.


## 16. Atualização da árvore após os novos relatórios substantivos

Nova leitura recursiva em `main` no snapshot `d673daf5c50c803d2eaeffcc1197a033bcaca874` encontrou 3.195 entradas (2.667 blobs e 528 diretórios), sem truncamento. A varredura de caminhos encontrou 23 nomes com termos Bíblia/MAV, todos classificados em `CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md`: quatro arquivos MAV ambíguos preservados e dezenove artefatos de decisão/auditoria/proveniência da integração. A varredura de conteúdo continua pendente; busca de código não retornou resultados utilizáveis. Nenhuma evidência de conteúdo bíblico fonte foi identificada por nome de caminho.


## 17. Atualização da auditoria — 13ª/14ª rodadas e busca de conteúdo

A revisão substantiva avançou para governança editorial, Salmos 23/91, templates, checklist, protocolo e esquema conceitual. Relatórios: `SUBSTANTIVE_GOVERNANCE_AND_PSALMS_23_91_REVIEW_2026-12-21.md` e `SUBSTANTIVE_TEMPLATES_AND_SCHEMA_REVIEW_2026-12-21.md`. O novo snapshot da árvore CODEX em `4960ebfd7045d83cacd6c8e34cf0fe0dc0bca21b` tem 3.198 entradas (2.670 blobs, 528 diretórios), sem truncamento, e 24 caminhos com termos relacionados. Busca GitHub de conteúdo retornou zero resultados com `incomplete_results=true`; não permite concluir ausência de referências. A leitura integral dos blobs continua pendente. Tarefa 1 permanece aberta.


## 18. Atualização da árvore após as rodadas 15 e 16

Snapshot atual `c4b0e1e781d573af5d1b56d4dadf71380131038b`: 3.201 entradas, 2.673 blobs, 528 diretórios, sem truncamento; 27 caminhos com termos relacionados. A varredura é de nomes/caminhos; conteúdo integral dos blobs permanece pendente. Busca de código GitHub retornou zero resultados com `incomplete_results=true`, não sendo evidência de ausência. Relatório de varredura atualizado em `CODEX_SCOPE_FULL_TREE_PATH_SCAN_2026-12-21.md` (commit `799be24f4c7f623d8c2ac81732500e5a5be41073`).


## 19. Atualização após a síntese aramaica Esdras 7:12–26

A fonte Bíblia HNK-MAV avançou para HEAD `f716339ba22e9b01c0da817e9baea3031412f816`, com síntese literária/administrativa do rescrito. O CODEX registrou a análise em `SUBSTANTIVE_ARAMAIC_EZRA_7_12_26_SYNTHESIS_REVIEW_2026-12-21.md`. Árvore CODEX no snapshot `17071ed480ad53c2e431c767ea7cefa989b42897`: 3.202 entradas, 2.674 blobs, 528 diretórios, sem truncamento; 28 caminhos relacionados. A leitura integral dos blobs continua pendente.


## 20. Revalidação dirigida da fronteira modular

A 18ª rodada reexaminou contratos, produto, Portal, catálogo, tipos e autoridade. Relatório `CODEX_MODULAR_BIBLE_BOUNDARY_REVALIDATION_2026-12-21.md` (commit `574ad9f1dd326e18f28f9ee43811080d7ad9db56`) confirma que a exclusão total foi superada pela DEC-007; integração modular permitida, sem conteúdo bíblico listado no catálogo. Domínio/schema permanecem pendentes das Tarefas 4 e 8. Snapshot da árvore: 3.203 entradas, 2.675 blobs, 528 diretórios, 29 caminhos relacionados; conteúdo integral ainda não varrido.


## 21. Atualização — matrizes hebraicas da fonte

A 19ª rodada registrou no CODEX a revisão das cinco matrizes contextuais hebraicas OSHB/WLC v2.2 para quatro lemas. O relatório `SUBSTANTIVE_HEBREW_CONTEXT_MATRICES_REVIEW_2026-12-21.md` (commit `5918d5f8bd11dfbdb51b86ae52e8414b9b0278da`) preserva status automatizado/preliminar, licenças e pendências críticas. Snapshot CODEX: 3.204 entradas, 2.676 blobs, 528 diretórios, 30 caminhos relacionados. Varredura integral do conteúdo continua pendente.


## 22. Atualização — protocolo textual e licenças de corpus

A 20ª rodada registrou a separação obrigatória entre hebraico, aramaico bíblico, NT grego, LXX e Peshitta, bem como restrições por licença/camada de anotação. Relatório `SUBSTANTIVE_TEXTUAL_PROTOCOL_AND_CORPUS_RIGHTS_REVIEW_2026-12-21.md` (commit `020bab652c125afc9ea9c9727137546e00a29e07`). Snapshot atual CODEX: 3.205 entradas, 2.677 blobs, 528 diretórios e 31 caminhos relacionados; conteúdo integral dos blobs permanece pendente.


## 23. Auditoria dos índices lexicais da fonte

A 21ª rodada registrou inconsistências no índice grego: referências do AT sob a seção NT e duplicação/transliteração incorreta de ἀνακαίνωσις/ἀνακαινόω. Relatório `SUBSTANTIVE_HEBREW_GREEK_INDEX_AUDIT_2026-12-21.md` (commit `c9ffb375e44d1a7cf3aed4338dd213d3bea05767`). Nenhuma correção foi feita na fonte. Snapshot CODEX: 3.206 entradas, 2.678 blobs, 528 diretórios, 32 caminhos relacionados.


## 24. Modelos de referência TE/TD/FE

A 22ª rodada examinou os modelos de referência e o fluxo de produção da fonte; o relatório `SUBSTANTIVE_STUDY_REFERENCE_MODELS_REVIEW_2026-12-21.md` (commit `c3e7c56d80a733e931867a5874577ecce9aab169`) não identificou conflito substantivo com a especificação v0.1.2. Snapshot CODEX: 3.207 entradas, 2.679 blobs, 528 diretórios e 33 caminhos relacionados; conteúdo integral dos blobs permanece pendente.


## 25. Minutas PDD/Documento Mestre/Manual

A 23ª rodada confirmou que PDD 2.0, Documento Mestre 2.0 e Manual de Publicação 1.0 permanecem EM_REVISAO; versões históricas aprovadas continuam válidas. As minutas são coerentes entre si e com a especificação TE/TD/FE, mas não são normas aprovadas. Relatório `SUBSTANTIVE_GOVERNANCE_DRAFTS_REVIEW_2026-12-21.md` (commit `9cd5aa0a3553cd64fa56798a6e7f827e4e6c30b9`). Snapshot CODEX: 3.208 entradas, 2.680 blobs, 528 diretórios e 34 caminhos relacionados.


## 26. Fontes históricas SRC-002/004/005/008/009/010

A 24ª rodada examinou seis fontes históricas. SRC-005 permanece manuscrito não oficial, com claims técnicos sem bibliografia a revisar; SRC-006 continua restrito e não foi lido; SRC-008/009/010 informam princípios incorporados no PDD 2.0 EM_REVISAO. Relatório `SUBSTANTIVE_HISTORICAL_SOURCES_SRC002_004_005_008_010_REVIEW_2026-12-21.md` (commit `1c3f46cc8467eb66abfe24dd5dd961d1628528b2`). Snapshot CODEX: 3.209 entradas, 2.681 blobs, 528 diretórios e 35 caminhos relacionados.


## 27. Fontes normativas históricas PDD/Documento Mestre 1.0

A 25ª rodada revisou as transcrições históricas do PDD aprovado de 15/12/2026 e Documento Mestre 1.0. Os documentos permanecem fontes históricas aprovadas em seus escopos; a arquitetura TE/TD/FE foi formalizada posteriormente e não deve ser retroprojetada sobre DM1. Relatório `SUBSTANTIVE_HISTORICAL_PDD_DM1_REVIEW_2026-12-21.md` (commit `9daa04ce14798d1abf4df5acf61d412ece59e5fc`). Snapshot CODEX: 3.210 entradas, 2.682 blobs, 528 diretórios e 36 caminhos relacionados.


## 28. Banco Mestre Central histórico

A 26ª rodada revisou `BANCO_MESTRE_CENTRAL_FONTE_HISTORICA.md` (v0.1.0, 18/12, base inicial em consolidação). A nota sobre ausência de texto integral aprovado do Salmo 23 é histórica e foi superada por arquivo aprovado posterior; a taxonomia de conteúdo TB/NE/CB/ATE/EA/MP/REF/GUIA não deve ser mapeada automaticamente para os modelos atuais. Relatório `SUBSTANTIVE_MASTER_REGISTER_HISTORICAL_REVIEW_2026-12-21.md` (commit `526ccd2122ee46f7f73465c039a07d1e2c83d732`). Snapshot CODEX: 3.211 entradas, 2.683 blobs, 528 diretórios e 37 caminhos relacionados.


## 29. Políticas e status da fonte

A 27ª rodada identificou desatualização de `STATUS_DOS_DOCUMENTOS.md`: especificação v0.1.2 foi aprovada pela DEC-2026-12-20-006, mas o quadro ainda a lista como v0.1.1 EM_REVISAO. O Plano Mestre seção 11 também conserva pendência antiga sobre TE dos Salmos, superada pela atualização posterior que declara NÃO_INICIADO. Relatório `SUBSTANTIVE_GOVERNANCE_STATUS_BACKUP_REVIEW_2026-12-21.md` (commit `5925538d7be5abe509b615701834fd203569e76d`). Snapshot CODEX: 3.214 entradas, 2.686 blobs, 528 diretórios, 39 caminhos relacionados.


## 30. Guias GPT e pacote operacional

A 28ª rodada identificou divergências no Guia Mestre (versão 1.0.2 no cabeçalho vs 1.0.3 no histórico), trechos antigos que mantêm FE derivado diretamente do TE e pacote consolidado 0.1.1 que embute especificação 0.1.1 EM_REVISAO, embora a especificação standalone v0.1.2 esteja APROVADA. O pacote para Fontes GPT permanece EM_REVISAO e precisa ser regenerado. Relatório `SUBSTANTIVE_GPT_GUIDES_AND_PACKAGE_AUDIT_2026-12-21.md` (commit `8b6fc4a4685f945aeb7c332fdb24d1619fea57c5`). Snapshot CODEX: 3.215 entradas, 2.687 blobs, 528 diretórios e 40 caminhos relacionados.


## 31. Registro consolidado de remediação da fonte

Criado `HNK_MAV_SOURCE_DOCUMENT_REMEDIATION_REGISTER_2026-12-21.md` (commit `1839305486c1eb07f116b8b66e2d6ee0b5468e42`), consolidando correções recomendadas na fonte para status da especificação, cadeia TE→TD→FE, Guias/Pacote GPT, README/Plano Mestre/TEMPLATE_TE e índice grego. Não foram aplicadas alterações na fonte independente. Snapshot CODEX: 3.216 entradas, 2.688 blobs, 528 diretórios e 41 caminhos relacionados.


## 32. Auditoria crítica aramaica de Esdras 7:12–26

A fonte avançou para HEAD `25de5d461c4d089c0dda08e3cebf410c45a4c31f`, com auditoria crítica do texto CAL, variantes TM/LXX, 1 Esdras, transcrição Peshitta e contexto aquemênida. Relatório `SUBSTANTIVE_ARAMAIC_CRITICAL_AUDIT_EZRA_7_12_26_REVIEW_2026-12-21.md`. Texto digital foi conferido, mas verbetes individuais e aparatos permanecem pendentes. Snapshot CODEX: 3.217 entradas, 2.689 blobs, 528 diretórios, 42 caminhos relacionados.


## 33. Avanço independente da branch main

O CODEX main recebeu PR #70, adicionando catálogo visual de Sefer Yetzirah em `docs/research/yetzirah/`. O novo caminho não pertence à fronteira Bíblia HNK-MAV. Snapshot atual: 3.218 entradas, 2.690 blobs, 528 diretórios, 42 caminhos relacionados; árvore não truncada. A leitura integral dos blobs segue pendente.
