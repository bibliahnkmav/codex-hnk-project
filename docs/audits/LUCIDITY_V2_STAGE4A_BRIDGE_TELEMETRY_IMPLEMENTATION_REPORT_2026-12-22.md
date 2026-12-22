# Relatório de implementação Lucidity V2 — Etapa 4A Bridge + Telemetry

- Data: 2026-12-22
- Decisão: DEC-2026-12-22-014
- Estado: IMPLEMENTAÇÃO V2 CONCLUÍDA E INTEGRADA — PR #106 MERGED
- Branch: lucidity-v2-stage4a-bridge-telemetry
- Pull request: https://github.com/bibliahnkmav/codex-hnk-project/pull/106
- CI: https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51054016849

## Integração na main

PR #106 foi integrado em 2026-12-22. Merge commit: 8f4002fe0c1cc1913c76ce25a39c895f4f7a160f. O CI V2 executado sobre o HEAD do PR foi SUCCESS (run 51054016849) e repetido após o merge na main com SUCCESS (run 51054337628).

## 1. Entregas

- Mapeamento semântico aprovado em LUCIDITY_V2_BRIDGE_SEMANTIC_MAPPING_V0.1.md e registrado na DEC-014.
- Bridge V2 aditivo em packages/lucidity-bridge/src/v2.mjs.
- Telemetry V2 aditiva em packages/lucidity-telemetry/src/v2.mjs.
- Entradas versionadas ./v2 e exports aditivos; superfície V1 mantida.
- Persistência pelo LuciditySqliteStore existente, sem alteração das invariantes do Store.
- Fluxo real Claim Dossier → Record V2 → RECORD_CREATED → Store → REVIEW_RECORDED → AUTHORITY_DECIDED → replay.
- IDs de Record/Event gerados no namespace HNK e independentes de claim_id.
- Review humano preserva os quatro outcomes do gate; review não promove autoridade.
- Decisão de autoridade exige explicitHumanDecision=true, decidedBy=TW, decisionId, decidedAt, scope e canonRef.
- Correção dos imports do teste L2 para a API realmente exportada; a integração V2 executável está coberta por test/v2-integration.test.mjs.
- Workflow dedicado .github/workflows/lucidity-v2-stage4a.yml.

## 2. Mapeamento semântico

A integração não atribui verdade, crença, dúvida, prova ou autoridade que não estejam declaradas na fonte. O Record inicial usa kind=UNRESOLVED, epistemicStatus=NOT_ASSESSED e proofScope=NONE. O dossier e a síntese permanecem ligados por ID, versão quando fornecida e digest. Dados sem representação direta no schema V0.3 continuam preservados no objeto-fonte e não são copiados para campos inventados.

A decisão canônica é uma operação independente da revisão humana. A revisão pode aceitar uma síntese descritiva, mantê-la como hipótese, pedir mais evidências ou rejeitá-la no escopo; nenhuma dessas respostas altera authorityStatus.

## 3. Testes e CI

Workflow run 51053787324: SUCCESS.

| Gate | Resultado |
|---|---:|
| Schema Record/Event V0.3 e fixtures | 21 aprovados, 0 falhas |
| Núcleo Record/Event V2 | 24 aprovados, 0 falhas |
| Registry/Event Store e recovery | 15 aprovados, 0 falhas |
| Integração Bridge V2 end-to-end | 2 aprovados, 0 falhas |
| TypeScript V2 | aprovado |
| Gate geral V2 | SUCCESS |

O fluxo de integração verifica criação, idempotência da criação, review humano, ausência de promoção automática, rejeição de ator não-TW, decisão TW explícita, sequência de eventos e replay idêntico ao estado corrente.

## 4. Compatibilidade legada V1 — falhas preexistentes identificadas

As suítes V1 foram executadas separadamente como informativas e não bloquearam o gate V2. A execução confirmou uma incompatibilidade estrutural entre duas famílias:

- O contrato exposto na raiz de packages/lucidity-contract valida o formato documental V1: id, kind, statement, status, provenance, epistemic e audit.
- Bridge/Telemetry V1 ainda constroem e consomem o formato operacional legado: subjectId, subjectType, state, axes e refs específicos.

A chamada V1 createLucidityRecord com subjectId é rejeitada pelo contrato da raiz com “unknown record property: subjectId”. Por isso, os testes legados de Bridge/Telemetry não passam atualmente. A suíte do contrato V1 também permanece em 5/7, com duas falhas conhecidas: expectativa de mensagem de erro antes da exigência canonDecision e fixture HNK_APPROVED sem canonDecision.

Nenhuma alteração foi feita no validador V1, na semântica de seus estados ou nos dados existentes para mascarar esse conflito. A falha é registrada como evidência do F-01 sistêmico ainda aberto. A nova integração V2 não depende desses caminhos V1.

## 5. Arquivos e superfícies

- packages/lucidity-bridge/src/v2.mjs
- packages/lucidity-bridge/src/index.mjs (somente export V2 aditivo)
- packages/lucidity-bridge/package.json (subpath V2 e script de teste V2 separado)
- packages/lucidity-bridge/test/v2-integration.test.mjs
- packages/lucidity-bridge/test/l2-integration.test.mjs (imports alinhados aos exports reais; baseline ainda expõe incompatibilidade V1)
- packages/lucidity-telemetry/src/v2.mjs
- packages/lucidity-telemetry/src/index.mjs (somente export V2 aditivo)
- packages/lucidity-telemetry/package.json (subpath V2)
- .github/workflows/lucidity-v2-stage4a.yml
- DEC-014, mapeamento semântico, CHAT-042, plano e índice central.

Nenhum schema normativo Record/Event V0.3, módulo Store, API, UI, consumidor externo, repositório Bíblia, migração V1, dual-write, rollout ou desativação V1 foi alterado.

## 6. Workflow de app separado (fora da Etapa 4A)

No mesmo merge commit foi disparado o workflow Day 001 Web E2E (run 51054337525), que falhou antes do build: o passo de instalação usa pnpm install --frozen-lockfile, mas o repositório não contém pnpm-lock.yaml. Build Web e testes Playwright foram ignorados. Essa falha pertence ao pipeline do app, não ao gate Lucidity V2 Stage 4A, e não bloqueou a integração do código no repositório. Nenhum arquivo do app ou desse workflow foi alterado nesta etapa.

## 7. Estado final e pendências

**Etapa 4A:** implementação V2 concluída e integrada na main pelo PR #106 (merge commit 8f4002fe0c1cc1913c76ce25a39c895f4f7a160f).

**F-01:** permanece aberto porque a coexistência sistêmica das famílias V1 e V2 e a conformidade dos consumidores legados ainda não estão resolvidas.

**Etapa 4B:** não autorizada — APIs, consumidores e UI.

**Etapa 5:** não autorizada — migração e rollout.

O resultado desta etapa não declara Lucidity integralmente operacional nem libera consumidores externos. A aprovação do PR integra somente o incremento 4A.
