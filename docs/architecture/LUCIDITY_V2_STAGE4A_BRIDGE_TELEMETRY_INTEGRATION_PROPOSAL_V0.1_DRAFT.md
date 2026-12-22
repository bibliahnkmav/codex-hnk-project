# Lucidity V2 — Proposta da Etapa 4A: integração Bridge + Telemetry V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA — AGUARDA DECISÃO EXPLÍCITA DO PROPRIETÁRIO
- **Base normativa:** DEC-2026-12-22-011 — Record/Event V0.3
- **Etapas concluídas:** 1 (schemas), 2 (tipos/núcleo), 3 (Registry/Event Store)
- **Autorização de implementação:** DEC-2026-12-22-013 cobre somente a Etapa 3
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`

## 1. Objetivo e recomendação

Preparar a integração de Lucidity V2 com o Bridge de evidências e Telemetry existentes, preservando integralmente os contratos e fluxos V1.

Recomendo dividir a Etapa 4 original em dois incrementos:
- **4A — Bridge + Telemetry V2:** integração de Claim Dossier e Human Evidence Review Gate com Record/Event V2 e o Registry/Event Store concluídos.
- **4B — APIs, consumidores e UI:** exposição e consumo dos dados V2, sem exigir que o aplicativo bloqueie a evolução documental e operacional do repositório.

Esta proposta submete somente a Etapa 4A. A Etapa 4B e a Etapa 5 continuam sem autorização.

## 2. Evidência revalidada no HEAD

### 2.1 Bridge existente é V1

\`packages/lucidity-bridge/src/index.mjs\` importa \`assertLucidityRecord\` e \`createLucidityRecord\` da raiz de \`@hnk/lucidity-contract\`, e \`createLucidityTransition\` de \`@hnk/lucidity-telemetry\`.

O Bridge atual trabalha com:
- \`subjectId\`, \`subjectType\`, \`state\`, \`axes\`;
- referências V1 com \`kind/id/digest\`;
- estados como \`EVIDENCE_ATTACHED\`, \`REVIEWED\`, \`CANON_APPROVED\`;
- transições V1 com \`fromState/toState\` e registros completos anterior/resultante.

Não é uma implementação de Record/Event V2.

### 2.2 Telemetry existente é V1

\`packages/lucidity-telemetry/src/index.mjs\` declara \`HNK-LUCIDITY-EVENT-V1\`. O evento V1 não contém o envelope normativo V2 com \`recordId\`, \`eventType\`, \`eventSequence\`, \`beforeVersion/afterVersion\`, \`changeSet\` e digests.

O adaptador V2 deverá produzir Events V2 completos e persistir pelo store. Não converter o evento V1 por semelhança nominal.

### 2.3 Divergência de teste L2 a resolver

\`packages/lucidity-bridge/test/l2-integration.test.mjs\` importa \`lucidityFromClaimDossier\`, \`lucidityFromHumanReview\` e \`approveLucidityCanon\`, enquanto a superfície atualmente exportada em \`src/index.mjs\` expõe \`bridgeClaimDossierToLucidity\`, \`bridgeHumanReviewToLucidity\` e \`attachExplicitCanonDecision\`, além das funções de transição.

Há uma divergência estática entre nomes importados e exports. A proposta inclui reconciliar o teste com a API efetiva, preservando a intenção de integração real. Nenhum resultado de execução da suíte Bridge está alegado nesta proposta.

### 2.4 Consumidor de UI atual

\`apps/web/app/day-001/LucidityPanel.tsx\` recebe somente \`LEGACY_UNCLASSIFIED\` e exibe informação V1. Não é consumidor de Record/Event V2. A atualização de UI fica para 4B e não bloqueia 4A.

## 3. Princípios obrigatórios

1. **V1 preservada:** não remover, renomear ou reinterpretar exports, schemas, dados ou eventos V1.
2. **V2 explícita:** novos adapters e funções com nomes versionados ou claramente V2; sem mudança silenciosa de contrato.
3. **Sem migração implícita:** registros V1 persistidos não serão convertidos em massa.
4. **Sem auto-canon:** dossier, evidência ou review gate não pode promover automaticamente \`HNK_APPROVED\`.
5. **Decisão humana explícita:** autoridade canônica exige decisão humana compatível com DEC-011, ator HUMAN, autoridade TW e canonRef.
6. **Sem inferência de identidade:** \`subjectId\` do dossier não será usado como \`recordId\`; IDs de Record/Event serão gerados/registrados no store.
7. **Proveniência preservada:** fonte, autoria, agente de entrada, timestamps, links, digest e escopo não podem ser descartados ou reclassificados por conveniência.
8. **Store como autoridade de escrita:** eventos e estado corrente serão gravados por \`LuciditySqliteStore\`, não por atualizações paralelas em arquivos.
9. **Sem dependência do app:** integração de domínio e testes executáveis no repositório precedem qualquer UI.
10. **Sem mudança normativa tácita:** se o mapeamento exigir mudança de schema V0.3, parar e submeter revisão separada.

## 4. Mapeamento semântico — decisões que precedem código

O contrato V2 não possui um campo \`CLAIM\` em \`kind\`; o vocabulário fechado inclui DATA, SOURCE, TESTIMONY, HYPOTHESIS, EXPERIMENT, EVIDENCE, CONTRADICTION, CANON_CANDIDATE, CANON, REJECTED e UNRESOLVED. Portanto, o Bridge não pode copiar o nome do tipo V1 ou criar um enum novo sem decisão.

A proposta deve consolidar uma tabela de mapeamento aprovada para:

| Entrada de origem | Destino V2 candidato | Decisão necessária |
|---|---|---|
| Claim Dossier.statement | Record.statement | Preservar formulação e escopo originais; sem reescrita semântica. |
| Claim Dossier.claim_id | Record.subject.subjectId | Manter como identidade do sujeito; nunca como recordId. |
| Claim Dossier | Record.kind | Escolher entre HYPOTHESIS, DATA ou outro valor permitido com justificativa semântica; não inferir apenas pelo nome “claim”. |
| Claim Dossier evidence_links | references.evidence / provenance.sourceRefs | Distinguir evidência de fonte documental e preservar IDs/digests. |
| Claim Dossier epistemic boundary | epistemic.epistemicStatus / proofScope | Mapear somente estados efetivamente declarados; ausência permanece não atribuída. |
| Human Evidence Review Gate | reviewStatus + review | Exigir revisão válida, outcome, reviewer, timestamp, sinal humano e rationale. |
| Decisão canônica explícita | authorityStatus + authorityDecision + references.canon | Exigir ator humano TW, decisão explícita, escopo, timestamp, canonRef e outcome correspondente. |
| Transição | Event V2 | Construir sequence, versões, before/after digests e changeSet a partir do estado persistido no store. |

A decisão final de cada linha será registrada em uma tabela normativa do Bridge V2 antes da implementação. Nenhum default será inventado para preencher lacunas de proveniência ou epistemologia.

## 5. Escopo solicitado da Etapa 4A

### 5.1 Bridge V2

- Criar módulo V2 aditivo no pacote \`packages/lucidity-bridge\`.
- Validar Claim Dossier e Human Evidence Review Gate pelas funções existentes.
- Produzir Record V2 com referências tipadas e proveniência rastreável.
- Preservar separação entre evidência, interpretação, review e autoridade.
- Implementar caminho de revisão humana e caminho de decisão canônica como operações separadas.
- Nenhuma decisão canônica pode ser criada sem entrada humana explícita válida.
- Não alterar as funções V1 existentes.

### 5.2 Telemetry V2

- Criar funções explícitas para construir Event V2 conforme schema V0.3.
- Registrar ator, motivo, timestamp, causalidade/correlação e changeSet.
- Exigir actor HUMAN para AUTHORITY_DECIDED, AUTHORITY_REVOKED e REVIEW_REOPENED.
- Usar versão, sequência e digest atuais do store; não calcular sequência em memória independente.
- Persistir via \`createRecord\` ou \`appendEvent\`, com idempotencyKey.
- Replay V2 deverá usar o Event Store V2; manter replay V1 separado.

### 5.3 Integração e testes

- Corrigir divergência de imports/exports no teste L2 atual.
- Testar Claim Dossier real → Record V2 → Event V2 → Store → replay.
- Testar Human Review Gate pendente e aprovado, sem auto-canon.
- Testar decisão canônica ausente, inválida e explicitamente autorizada por TW.
- Testar referência/digest inválido, sujeito divergente, actor inadequado e changeSet incompatível.
- Testar idempotência, colisão, replay e recuperação.
- Testar coexistência sem quebra dos contratos V1.
- Executar CI de Bridge, Telemetry e V2 store em gates identificáveis.

## 6. Arquivos/superfícies candidatas

- \`packages/lucidity-bridge/src/\` — módulos V2 aditivos.
- \`packages/lucidity-bridge/test/\` — integração V2 e regressão V1.
- \`packages/lucidity-telemetry/src/\` — construtores V2 sem substituir V1.
- \`packages/lucidity-telemetry/test/\` — testes V2.
- \`packages/lucidity-contract/src/v2-store.mjs\` — API existente do store; sem alterar invariantes aprovadas sem nova decisão.
- Documentação \`docs/architecture/\` e \`docs/governance/\`.

A confirmação de caminhos e exports ocorrerá no HEAD da branch de implementação antes de cada alteração.

## 7. Fora do escopo da Etapa 4A

- APIs HTTP ou endpoints públicos.
- UI Day/Living Grimoire e migração de componentes de frontend.
- Alteração de consumidores externos não listados.
- Migração de registros V1 existentes, escrita dupla, rollout ou desativação V1.
- Migração em lote de Claims/Dossiers.
- Alteração dos schemas normativos Record/Event V0.3.
- Alteração de decisões canônicas ou conteúdo histórico.
- Integração com outros repositórios.

Esses itens podem compor uma proposta futura da Etapa 4B ou Etapa 5, conforme dependências e evidências.

## 8. Critérios de aceite

1. Mapeamento semântico aprovado e documentado antes de código.
2. Bridge V2 cria Record V2 válido com proveniência e referências completas.
3. Telemetry V2 gera Event V2 válido com sequência, versões, changeSet e digests consistentes.
4. Store persiste Record/Event atomicamente e replay reconstrói o estado.
5. Review não promove autoridade canônica.
6. Canon approval exige decisão explícita TW e canonRef.
7. IDs de Record e sujeito permanecem independentes.
8. Imports/exports do teste L2 reconciliados e teste de integração real aprovado.
9. Suítes V1 preservadas e aprovadas ou falhas preexistentes explicitamente identificadas.
10. CI V2 + Bridge + Telemetry aprovado.
11. Relatório lista cobertura, limitações, regressões e arquivos alterados.
12. Nenhuma API/UI/consumidor/migração V1 é incluída.

## 9. Texto de decisão submetido

> **Proposta — AUTORIZAR ETAPA 4A:** autorizo a consolidação do mapeamento semântico e a implementação aditiva do Bridge V2 e Telemetry V2 para integrar Claim Dossier e Human Evidence Review Gate a Record/Event V2 e ao Registry/Event Store, incluindo testes de integração real, replay, idempotência, regressão V1, documentação e CI. Os contratos V1 devem permanecer preservados. Nenhuma promoção canônica automática é permitida; autoridade canônica exige decisão humana explícita conforme contrato V2. Não autorizo nesta etapa APIs, UI, consumidores externos, migração V1, escrita dupla, rollout ou desativação V1. Qualquer alteração dos schemas normativos V0.3 exige nova decisão. A Etapa 4B e a Etapa 5 exigem autorização própria.

## 10. Decisão pendente

- Etapas 1, 2 e 3: concluídas.
- Etapa 4A: proposta preparada; aguarda decisão explícita.
- Etapa 4B: não iniciada/não autorizada — APIs, consumidores e UI.
- Etapa 5: não iniciada/não autorizada — migração e rollout.
- F-01: permanece aberto até integração sistêmica comprovada.
