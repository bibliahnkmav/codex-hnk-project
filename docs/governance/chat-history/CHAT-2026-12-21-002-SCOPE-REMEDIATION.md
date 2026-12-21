# Histórico de conversa — 2026-12-21 — Remediação da fronteira de escopo

- **Projeto:** CODEX-HNK
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Data:** 2026-12-21
- **Tipo:** aprovação de remediação e execução documental
- **Status:** registro histórico da remediação executada sob a interpretação de escopo então vigente; a exclusão absoluta foi posteriormente corrigida pela DEC-2026-12-21-007.

## 1. Aprovação do proprietário

O proprietário respondeu **AS** ao plano de remediação dos sete documentos/seções explicitamente identificados na auditoria de fronteira. A autorização foi aplicada somente ao repositório CODEX-HNK.

A determinação vigente permanece: Bíblia HNK-MAV é independente; nenhum trabalho editorial, textual, de estudos, auditoria de fontes, tradução, integração, catálogo, Portal, manutenção ou operação da Bíblia será executado no CODEX-HNK. O repositório independente da Bíblia não será alterado pelo CODEX-HNK.

## 2. Execução concluída nesta etapa

### Documentos removidos do CODEX-HNK

1. `docs/architecture/HNK_BIBLICAL_SOURCE_AND_TRANSLATION_BOUNDARY_V1.md` — commit `62f5e7bbe2a3e406522fb34ca65a69ccd693df45`.
2. `docs/content/HNK_MAV_SOURCE_AUDIT_FOR_PRACTICE_V0.md` — commit `3f5c8142fdcab882f3da8b7034e99b226168a9f7`.
3. `docs/audits/HNK_PRACTICE_FIRST_BIBLICAL_CONTENT_READINESS_2026-12-20.md` — commit `0f0614830f38a675d3eb520fac7d2d39e2ea59d4`.
4. `docs/audits/HNK_MAV_TE_TD_FE_OPERATIONAL_PACKAGE_REVIEW_2026-12-20.md` — commit `26859feb76a78a65f41c0b5dc7940075cfc01d67`.

### Documentos gerais atualizados

1. `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` — seção de integração bíblica removida; hierarquia geral preservada. Commit `4a4d9ef6652f39931f214420174a5e6528960542`.
2. `docs/governance/HNK_ECOSYSTEM_AUTHORITY_MAP_V1.md` — seção de fonte bíblica oficial removida; demais autoridades preservadas. Commit `54404a06f67a04960ac07131206cfe82795dc8b4`.
3. `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md` — decisão vigente de exclusão de escopo registrada; conteúdo anterior mantido apenas como histórico supersedido. Commit `1591ffecbfac85b80aa294ea9092b0ba3631fc0e`.

O relatório de auditoria foi atualizado com as operações e os achados residuais. Commit `507e3820ac59a762348569b5b3fe3eef3a366b6b`.

## 3. Achados adicionais

A leitura direcionada de 15 arquivos relevantes, após inspeção da árvore recursiva com 2.637 caminhos, encontrou outras referências que excedem os sete itens aprovados:

- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`;
- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`;
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`;
- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`;
- `packages/practice-catalog/src/admission.ts`;
- `packages/practice-catalog/src/types.ts`;
- `packages/practice-catalog/test/catalog.test.mjs`.

Esses arquivos não foram alterados nesta etapa. Sua retirada exige plano complementar para redefinir o HNK Practice/Portal e preservar os demais domínios e funções do CODEX-HNK. A varredura integral de conteúdo dos 2.637 caminhos não foi concluída; não se afirma que todas as referências foram encontradas.

## 4. Materiais preservados por ambiguidade

Permanecem sem alteração os quatro arquivos MAV cuja relação com a Bíblia HNK-MAV não foi comprovada:

- `canon/references/mav/README.md`;
- `canon/references/mav/ecclesiology-ministry-research-matrix-v1.md`;
- `docs/architecture/HNK_MAV_BEREAN_GIFTS_PROTOCOL_V1.md`;
- `docs/architecture/HNK_MAV_PROVENANCE_EXTENSION_V1.md`.

## 5. Limites respeitados

- Nenhum arquivo do repositório independente `bibliahnkmav/biblia-hnk-mav` foi consultado ou alterado nesta etapa.
- Nenhum conteúdo bíblico foi copiado ou integrado.
- Nenhum arquivo residual ou ambíguo foi alterado sem autorização específica.
- Nenhum teste de build/CI foi executado como parte desta remediação documental.

## 6. Estado e próximo passo

- Sete itens iniciais: remediação documental executada.
- Varredura integral de texto: pendente.
- Referências residuais de catálogo, produto, código e testes: inventariadas parcialmente; aguardam plano complementar.
- Quatro arquivos MAV ambíguos: aguardam classificação do proprietário.
- Tarefa 01: ainda não concluída; não avançar para a tarefa 02 até resolver os resíduos e limites pendentes.


## 7. Aprovação complementar e execução — 2026-12-21

O proprietário respondeu **AS** ao plano complementar para remover referências e dependências da Bíblia HNK-MAV encontradas em produto, Portal, catálogo, contratos e documentação técnica.

### 7.1 Produto e Portal

- Product Brief e First Journey foram atualizados para retirar estudo bíblico, modelos TE/TD/FE e dependências da Bíblia HNK-MAV.
- O Portal `/practice` deixou de exibir o domínio `BIBLICAL_CHRISTIAN`; os demais cinco domínios foram preservados.
- A especificação de produto mantém espiritualidade cristã em sentido geral, sem estudo editorial bíblico HNK-MAV.

### 7.2 Catálogo e contratos

- Tipos, validação, admissão e testes do pacote `@hnk/practice-catalog` foram atualizados para remover o domínio bíblico, os modelos de estudo e a dependência de tradução/fonte externa.
- O schema do catálogo foi elevado de 2.0.0 para 3.0.0 por incompatibilidade de contrato. Não havia registros ativos no catálogo.
- A fixture de teste passou a usar fonte neutra do domínio Kardecista; testes genéricos de direitos, fonte imutável, renderização, privacidade e segurança foram preservados.
- Os documentos de contrato e desenho do catálogo foram reescritos como especificações genéricas ativas; regras antigas de integração foram marcadas como supersedidas.

### 7.3 Outros documentos e arquivos retirados

- Atualizados: `HNK_PRACTICE_DAY_INDEPENDENT_RUNTIME_BOUNDARY_V0.md`, `HNK_PRACTICE_TECHNICAL_FEASIBILITY_AUDIT_V0.md`, `HNK_PRACTICE_FIRST_IMPLEMENTATION_SLICE_PLAN_V0.md`, `HNK_PRACTICE_IMPLEMENTATION_PREFLIGHT_AND_PORTAL_SHELL_V0.md`, `HNK_PRACTICE_RUNTIME_TECHNICAL_AUDIT_V0.md`, `HNK_PRACTICE_ARCHITECTURE_CAPABILITIES_GAPS_MATRIX_V1_2026-12-20.md`.
- Removidos: `docs/content/PSALM_23_EDITORIAL_DELIBERATION_PROPOSAL_V0.md` e `docs/content/PSALM_23_PRELIMINARY_TEXTUAL_AUDIT_V0.md`.

### 7.4 Testes

- GitHub Actions run `50799999521`: catálogo, typecheck, 12 testes unitários e typecheck da rota Portal — **SUCCESS**.
- GitHub Actions run `50799999490`: Day 001 Web E2E — **FAILURE** na instalação de dependências do workspace; etapas de build e E2E não foram executadas. Não é declarado E2E aprovado.

### 7.5 Referências preservadas e limites

- Contratos Day 010–060 contêm confirmações de oração/orientação associadas a referências de Salmos, sem referência ao repositório HNK-MAV, sem texto HNK-MAV e sem modelos editoriais do projeto independente. Permaneceram intactos para preservar contratos Day existentes; eventual remoção de toda referência bíblica genérica exige decisão específica.
- Quatro arquivos MAV ambíguos permanecem intactos.
- A pesquisa de código do GitHub não forneceu resultados utilizáveis. A árvore atual contém 2.635 caminhos; foram examinados arquivos direcionados de produto, Portal, catálogo, contratos e documentação, mas não foi possível ler integralmente todos os blobs. A varredura integral continua pendente.
- Nenhuma operação foi executada no repositório independente `bibliahnkmav/biblia-hnk-mav`.

## 8. Estado após a remediação complementar

A remediação aprovada de produto, Portal, catálogo, contratos e documentos editoriais identificados foi executada. A tarefa 01 permanece aberta apenas para concluir a varredura integral possível e resolver as classificações pendentes (quatro arquivos MAV ambíguos e referências genéricas de Salmos nos contratos Day). Não avançar à tarefa 02 antes da conclusão formal da tarefa 01.


## 9. Correção posterior do proprietário — 2026-12-21

A regra de exclusão total de consulta e incorporação descrita nas seções anteriores foi expressamente corrigida. O proprietário determinou que a Bíblia HNK-MAV permanece independente, mas seus materiais podem e devem ser utilizados pelo CODEX-HNK. O proprietário aprovou (**AS**) a estratégia modular, sem espelhamento integral automático.

- Decisão vigente: `docs/governance/DEC-2026-12-21-007-BIBLIA-HNK-MAV-INTEGRACAO-MODULAR.md`.
- Repositório-fonte consultado em modo somente leitura: `bibliahnkmav/biblia-hnk-mav`.
- Commit consultado: `29c8ed7e97a867b9de629f0c161ffe212577a059`.
- Inventário: 160 caminhos, 135 arquivos e 25 diretórios.
- Nenhuma escrita foi realizada no repositório-fonte.
- As alterações de remediação descritas neste histórico não foram revertidas automaticamente; serão reavaliadas individualmente.
- A tarefa 01 permanece aberta até classificação da fonte, revisão dos materiais ambíguos, reavaliação das mudanças anteriores e conclusão da varredura do CODEX.


## 10. Nota de supersessão — DEC-2026-12-21-007

As seções 1 a 8 registram fielmente a remediação executada quando a instrução do proprietário era interpretada como exclusão total de referências e uso. Essa interpretação foi posteriormente corrigida pelo proprietário: a Bíblia HNK-MAV continua independente e seu repositório-fonte permanece sem escrita pelo CODEX, mas consulta e incorporação modular seletiva são permitidas sob proveniência, status editorial, aprovação, direitos e histórico. A DEC-2026-12-21-007 é a regra vigente. A seção 9 registra essa correção, e a Tarefa 01 reavaliou a fronteira e concluiu com limites documentados. Este histórico não deve ser usado como instrução operacional atual para exclusão total.
