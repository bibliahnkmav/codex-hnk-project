# CHAT-039 — Hardening do Registry e Event Store Lucidity V2

- **Data:** 2026-12-22
- **Elemento CODEX:** Lucidity V2 — Etapa 3: Registry e Event Store
- **Estado:** HARDENING ADICIONAL EM PR #103; CI V2 SUCCESS.
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`
- **PR:** https://github.com/bibliahnkmav/codex-hnk-project/pull/103

## 1. Contexto

Após os PRs #101 e #102 e os primeiros resultados do CI, a revisão do incremento revelou pontos que exigiam endurecimento antes de considerar o Event Store confiável:
- a conexão SQLite estava exposta publicamente no objeto store;
- conexões independentes poderiam tentar usar INSERT OR REPLACE para contornar triggers DELETE quando recursive_triggers estivesse desabilitado;
- JSON Pointer ADD para a propriedade \`__proto__\` poderia alterar o protótipo do objeto;
- a chave idempotente não incluía expectedVersion/expectedDigest na identidade do comando;
- o resultado não distinguia uma operação nova de uma repetição deduplicada.

## 2. Alterações do PR #103

1. Conexão SQLite encapsulada como campo privado \`#db\`; a API pública não entrega acesso direto ao banco.
2. Testes abrem conexões independentes para exercer locks e triggers de modo realista.
3. Trigger \`BEFORE INSERT\` impede duplicação de \`eventId\` ou \`(recordId,eventSequence)\`, bloqueando \`INSERT OR REPLACE\` mesmo em conexão com recursive triggers desabilitado.
4. JSON Pointer ADD usa definição segura de propriedade, tratando \`__proto__\` como dado JSON.
5. Digest de idempotência para atualização inclui Record, Event, expectedVersion e expectedDigest.
6. Repetição idempotente retorna o mesmo resultado com \`replayed=true\`.
7. busyTimeoutMs exige inteiro seguro não negativo.

## 3. Evidência CI

Run 51049236218, Node.js 22.21.0:
- 21/21 testes de schema;
- 24/24 testes do núcleo;
- 12/12 testes do Registry/Event Store;
- TypeScript aprovado;
- workflow SUCCESS.

A suíte V1 informativa registrou 5/7, com duas falhas legadas conhecidas relacionadas à fixture HNK_APPROVED sem canonDecision. O gate V1 continua não bloqueante e separado do V2.

## 4. Integrações

- PR #101 integrado: merge commit \`755cd1be4bb31b56df677014afd6286640c48368\`.
- PR #102 integrado: merge commit \`e085118d9579b6bc634464eeee811310e8389f58\`.
- PR #103: aberto; contém os commits adicionais de hardening e aguarda integração.

## 5. Limites ainda pendentes

- O replay integral verifica continuidade e reconstrói o Record.
- Checkpoints podem ser criados e verificados, mas ainda não são usados como ponto inicial de replay/recuperação otimizada.
- Backup e restauração de banco ainda precisam de procedimento e teste reproduzível.
- Sem Bridge, Telemetry, APIs, UI, consumidores ou migração V1.
- F-01 permanece aberto.
- A Etapa 3 não está concluída até integrar o PR #103 e fechar os critérios operacionais restantes.

**Conclusão:** o hardening adicional passou pelo CI V2; o PR #103 aguarda merge. Este registro não declara a Etapa 3 concluída.
