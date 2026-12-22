# CHAT-041 — Proposta da Etapa 4A Bridge + Telemetry Lucidity V2

- **Data:** 2026-12-22
- **Elemento CODEX:** Lucidity V2 — Etapa 4A: Bridge + Telemetry V2
- **Estado:** PROPOSTA PUBLICADA; AGUARDA DECISÃO EXPLÍCITA.
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`

## 1. Contexto após a Etapa 3

A Etapa 3 foi concluída no escopo da DEC-013, com Registry/Event Store local, replay, checkpoints, backup e CI V2 aprovado. F-01 permanece aberto até integração sistêmica.

## 2. Inspeção do Bridge/Telemetry existente

A inspeção do HEAD confirmou:
- \`packages/lucidity-bridge\` e \`packages/lucidity-telemetry\` implementam contratos V1.
- Bridge V1 usa \`subjectId/state/axes\` e funções \`createLucidityRecord\` / \`createLucidityTransition\`.
- Telemetry V1 emite \`HNK-LUCIDITY-EVENT-V1\`, sem sequência, changeSet e digests V2.
- O teste \`test/l2-integration.test.mjs\` importa nomes que não correspondem aos exports atuais de \`src/index.mjs\`; trata-se de divergência estática a reconciliar. Nenhuma execução de CI Bridge foi alegada.
- \`apps/web/app/day-001/LucidityPanel.tsx\` recebe apenas \`LEGACY_UNCLASSIFIED\`; não consome Record/Event V2.

## 3. Proposta publicada

\`docs/architecture/LUCIDITY_V2_STAGE4A_BRIDGE_TELEMETRY_INTEGRATION_PROPOSAL_V0.1_DRAFT.md\`

A proposta recomenda dividir a Etapa 4:
- 4A: Bridge e Telemetry V2, integração real com Claim Dossier/Human Evidence Review Gate e store.
- 4B: APIs, consumidores e UI, sem tornar o aplicativo bloqueador do repositório.

A Etapa 4A exige aprovar previamente o mapeamento semântico de Claim Dossier, evidência, epistemologia, review e autoridade canônica. Não permite preencher lacunas por inferência.

## 4. Salvaguardas

- V1 permanece preservada.
- Sem migração de registros existentes, escrita dupla ou rollout.
- Sem API, UI ou consumidores externos na 4A.
- Sem auto-canon; decisão canônica exige ator humano TW, decisão explícita e canonRef.
- Sem alteração dos schemas normativos V0.3.
- Etapa 4B e Etapa 5 exigem autorização própria.

## 5. Estado e próximo gate

- Etapas 1–3: concluídas.
- Etapa 4A: proposta publicada; aguarda AS explícito.
- Etapa 4B: não autorizada.
- Etapa 5: não autorizada.
- F-01: aberto.

**Conclusão:** este registro documenta a preparação da proposta e a evidência de baseline. Não autoriza implementação Bridge/Telemetry V2.
