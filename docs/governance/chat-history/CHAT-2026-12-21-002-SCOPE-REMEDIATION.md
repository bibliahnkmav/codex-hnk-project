# Histórico de conversa — 2026-12-21 — Remediação da fronteira de escopo

- **Projeto:** CODEX-HNK
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Data:** 2026-12-21
- **Tipo:** aprovação de remediação e execução documental
- **Status:** AS recebido; sete itens iniciais tratados; remediação complementar pendente de delimitação/aprovação.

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
