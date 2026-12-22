# CHAT-038 — Autorização e implementação inicial da Etapa 3 Lucidity V2

- **Data:** 2026-12-22
- **Elemento CODEX:** Lucidity V2 — Etapa 3: Registry e Event Store
- **Estado:** PR #101 E PR #102 INTEGRADOS; CI V2 APROVADO; HARDENING FINAL NO PR #103.
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`
- **PR:** https://github.com/bibliahnkmav/codex-hnk-project/pull/101

## 1. Direcionamento recebido

O proprietário respondeu \`AS\` à proposta específica da Etapa 3. A autorização foi formalizada na DEC-2026-12-22-013, com limites explícitos.

## 2. Decisão de armazenamento

Foi selecionado SQLite local por meio de \`node:sqlite\`, sem serviço externo obrigatório. O CI fixa Node.js 22.21.0. A API nativa SQLite é classificada pela documentação oficial como Stability 1.1 — Active development; o risco foi registrado na DEC-013. O banco operacional local não será tratado como arquivo Git sincronizado em tempo real.

## 3. Implementação inicial integrada

O PR #101 foi integrado pelo merge commit 755cd1be4bb31b56df677014afd6286640c48368. O PR contém:
- \`src/v2-store.mjs\`: Registry transacional, Event Store, transações Record+Event, idempotência, verificação de versão/digest, replay e checkpoints;
- \`src/v2-store.test.mjs\`: testes iniciais de JCS, changeSet, criação, idempotência, atualização, conflitos, rollback e append-only;
- export explícito de pacote \`./v2-store\`, sem alterar os exports V1;
- Node 22.21.0 e etapa de teste V2 no workflow;
- documentação de uso e limites no README.

## 4. Garantias implementadas no primeiro incremento

- Registry com chave primária para IDs de Records e Events dentro do mesmo banco.
- \`BEGIN IMMEDIATE\`, commit e rollback abrangendo registro de IDs, evento, estado corrente e chave idempotente.
- Triggers SQLite bloqueiam UPDATE/DELETE na tabela de Events.
- Escrita de atualização exige versão e digest esperados; não usa last-write-wins.
- Repetição de chave idempotente com mesmo payload retorna o resultado já gravado; payload diferente conflita.
- Digest do estado usa SHA-256 da serialização JCS do Record.
- Replay percorre o log completo e compara estado reconstruído com o estado corrente.
- Checkpoint é adicional e verificável; o log não é removido.

## 5. Resultado do PR #101

O PR #101 foi integrado pelo merge commit \`755cd1be4bb31b56df677014afd6286640c48368\`.

Run 51048361905:
- schemas/fixtures: 21 aprovados;
- núcleo Record/Event: 24 aprovados;
- store: 7 aprovados;
- TypeScript: aprovado;
- V1 informativo: 5 aprovados, 2 falhas legadas conhecidas (HNK_APPROVED sem canonDecision), sem bloquear o gate V2.

## 6. Resultado do PR #102

O PR #102 foi integrado pelo merge commit \`e085118d9579b6bc634464eeee811310e8389f58\`.

Incluiu a declaração TypeScript do subpath e ampliou testes para rollback, lock entre conexões SQLite, corrupção de Event/checkpoint, Unicode JCS e JSON Pointer. O run 51048828732 concluiu SUCCESS:
- schemas/fixtures: 21 aprovados;
- núcleo: 24 aprovados;
- store: 12 aprovados;
- TypeScript: aprovado;
- V1 informativo: 5/7, duas falhas legadas conhecidas.

## 7. Hardening adicional no PR #103

O PR #103 contém:
- conexão SQLite encapsulada como campo privado;
- testes usando conexões independentes, sem acesso público à conexão interna;
- trigger BEFORE INSERT para impedir INSERT OR REPLACE de regravar Events, inclusive em conexões com recursive_triggers desabilitado;
- proteção de JSON Pointer contra mutação de protótipo via \`__proto__\`;
- idempotência vinculada a expectedVersion e expectedDigest;
- retorno \`replayed=true\` em repetição idempotente;
- validação do busyTimeoutMs.

O run 51049236218 concluiu SUCCESS:
- schemas/fixtures: 21 aprovados;
- núcleo: 24 aprovados;
- store: 12 aprovados;
- TypeScript: aprovado;
- V1 informativo: 5/7, duas falhas legadas conhecidas.

O PR #103 aguarda integração. Os commits mais recentes ainda não fazem parte do branch principal até merge.

## 8. Salvaguardas e pendências

Schemas normativos V0.3 e DEC-011 permanecem inalterados. Lucidity V1 e seus testes permanecem separados. Não foram iniciadas Etapas 4 ou 5, Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla ou rollout.

Ainda falta concluir a via de recuperação otimizada por checkpoint e documentar procedimentos de backup/restauração testados. O replay integral já existe; checkpoints são criados e verificados, mas ainda não são usados como ponto de partida de replay. A Etapa 3 não está concluída e F-01 permanece aberto.

**Conclusão:** PR #101 e PR #102 integrados; CI V2 aprovado. PR #103 contém hardening adicional validado em CI e aguarda merge. A Etapa 3 continua EM ANDAMENTO.
