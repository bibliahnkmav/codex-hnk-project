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
