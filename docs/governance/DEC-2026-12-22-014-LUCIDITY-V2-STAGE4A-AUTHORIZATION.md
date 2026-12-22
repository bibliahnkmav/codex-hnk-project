# DEC-2026-12-22-014 — Autorização Lucidity V2 Etapa 4A

- Data: 2026-12-22
- Autoridade: Proprietário do HNK
- Estado: APROVADA — AS
- Elemento CODEX: Lucidity V2 — Bridge + Telemetry V2
- Base normativa: DEC-011 (Record/Event V0.3)
- Escopo: integração aditiva de Claim Dossier V1 e Human Evidence Review Gate V1 ao Record/Event V2 e Store.

## 1. Decisão

O proprietário respondeu AS à proposta da Etapa 4A. Fica autorizada a consolidação do mapeamento semântico e a implementação aditiva do Bridge V2 e Telemetry V2, incluindo integração real com Claim Dossier, Human Evidence Review Gate, Registry/Event Store, testes, documentação e CI.

## 2. Mapeamento semântico aprovado

Adota-se docs/architecture/LUCIDITY_V2_BRIDGE_SEMANTIC_MAPPING_V0.1.md como regra de implementação desta etapa.

- claim_id é identidade do sujeito; recordId é novo e independente.
- kind=UNRESOLVED, epistemicStatus=NOT_ASSESSED e proofScope=NONE são escolhas conservadoras; não inferem classificação nem prova.
- Texto e referências de origem são preservados; campos sem representação direta permanecem recuperáveis no dossier-fonte por ID/versão/digest.
- Review é classificação humana; REVIEWED não significa autoridade canônica.
- Decisão de autoridade exige explicitHumanDecision=true, decidedBy=TW, decisionId, decidedAt, scope e canonRef válidos.
- Nenhum default preenche lacunas de proveniência, epistemologia, ator, data ou decisão.

## 3. Escopo autorizado

1. Módulo Bridge V2 aditivo em packages/lucidity-bridge.
2. Construtores Telemetry V2 aditivos em packages/lucidity-telemetry.
3. Persistência pelo LuciditySqliteStore existente, sem alterar invariantes aprovadas.
4. Operações separadas de criação do Record, registro de revisão e decisão de autoridade.
5. Events V2 com sequência, versões, changeSet, digests, ator, motivo, timestamp e causalidade/correlação quando fornecidas.
6. Integração real e testes positivos/negativos, idempotência, replay, referências, decisão humana e regressão V1.
7. Reconciliação dos imports/exports divergentes do teste L2 com a API real, sem aliases falsos nem quebra da superfície V1.
8. Documentação, relatório final, atualização do plano/índice e registro da conversa.

## 4. Salvaguardas

- V1 preservada; nenhuma função, tipo, schema ou comportamento V1 será removido ou reinterpretado.
- Schemas normativos Record/Event V0.3 não serão alterados.
- Sem migração de registros V1 existentes, migração em lote, dual-write, rollout ou desativação V1.
- Sem API HTTP, UI, consumidor externo ou alteração de app.
- Sem promoção canônica automática por dossier, evidência ou review.
- Decisão de autoridade exige decisão humana TW explícita e canonRef; ator ausente ou inválido é rejeitado.
- recordId e subjectId permanecem independentes.
- Store é autoridade de escrita; sequência/digest não serão mantidos em contador paralelo.
- Alterar contrato V0.3 exige nova decisão.

## 5. Critérios de conclusão

- Mapeamento implementado conforme documento aprovado.
- Bridge V2 produz Record V2 validado pelo schema normativo.
- Telemetry V2 produz Events V2 válidos e persistidos pelo Store.
- Replay reconstrói estado idêntico e idempotência é comprovada.
- Review nunca altera autoridade.
- Autoridade só muda com decisão humana TW explícita e referência canônica.
- Integração L2 usa exports reais e é executável.
- Testes V1 preservados; falhas preexistentes identificadas separadamente.
- CI da integração aprovado e relatório publicado.
- Superfícies fora do escopo permanecem inalteradas.

## 6. Fora do escopo

Etapa 4B (APIs, consumidores e UI) e Etapa 5 (migração e rollout) exigem autorização própria. Não há autorização para outros repositórios nem para o app. F-01 permanece aberto até prova de integração sistêmica e conformidade dos consumidores relevantes.
