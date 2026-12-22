# Relatório de implementação — Lucidity V2 Etapa 3: Registry e Event Store

- **Data:** 2026-12-22
- **Estado:** ETAPA 3 CONCLUÍDA NO ESCOPO AUTORIZADO
- **Autorização:** DEC-2026-12-22-013
- **Contrato:** Lucidity V2 Record/Event V0.3 (DEC-2026-12-22-011)
- **Repositório:** \`bibliahnkmav/codex-hnk-project\`
- **Merge final de recuperação/backup:** \`1a0eae6dafbb7c68acafa54a671eb03aac6e8f78\`

## 1. Resumo executivo

A Etapa 3 implementou a camada operacional local para Registry, Event Store e recuperação. O trabalho preservou os schemas normativos V0.3 e Lucidity V1. O backend escolhido é SQLite embutido por \`node:sqlite\`, sem servidor ou serviço externo obrigatório.

A conclusão está limitada ao escopo aprovado na DEC-013. Não significa que Lucidity V2 esteja integrada a todos os consumidores, nem encerra o achado sistêmico F-01.

## 2. Decisão de backend

SQLite local via \`node:sqlite\` / \`DatabaseSync\`, runtime fixado no CI em Node.js 22.21.0.

Fundamentos:
- transações ACID locais e bloqueio de escrita entre conexões;
- sem banco servidor, conta SaaS ou serviço externo obrigatório;
- um único arquivo operacional reúne registry, Records, Events, idempotência e checkpoints;
- backup consistente por API online do SQLite;
- portabilidade e inspeção local.

**Risco conhecido:** a API nativa SQLite do Node 22.21.0 está classificada como Stability 1.1 — Active development. O CI fixa Node 22.21.0 e o risco está registrado na DEC-013. Uma mudança incompatível da API requer nova avaliação antes de atualizar o runtime.

O arquivo SQLite, WAL e SHM são dados operacionais locais. Não devem ser sincronizados como arquivos Git em tempo real. O GitHub permanece fonte canônica de código, contratos, decisões, documentação e histórico de trabalho.

## 3. Implementação entregue

### 3.1 Registry

- Tabela de IDs com chave primária compartilhada por Record e Event.
- Unicidade transacional no escopo de um banco SQLite.
- Registro de Record e Event dentro da mesma transação da escrita.
- Colisão gera erro estruturado e rollback integral.
- \`subjectId\` não é usado como \`recordId\`.

### 3.2 Event Store append-only

- Eventos armazenados em sequência por Record.
- Triggers impedem UPDATE e DELETE.
- Trigger BEFORE INSERT impede duplicação de eventId ou da combinação recordId/eventSequence, inclusive contra INSERT OR REPLACE.
- Escrita de criação grava Record+Event na mesma transação.
- Atualização grava Event+novo Record na mesma transação.
- BEGIN IMMEDIATE, COMMIT e ROLLBACK; falha após inserção do Event foi testada e não deixou estado parcial.
- Conexão SQLite encapsulada em campo privado; consumidores usam a API do store, não conexão SQL direta.

### 3.3 Concorrência e idempotência

- Atualizações exigem expectedVersion e expectedDigest.
- Escrita obsoleta é rejeitada; não há last-write-wins.
- SQLite bloqueia escritor concorrente até o busy timeout; teste com conexões independentes demonstrou falha fechada sob lock.
- Chaves idempotentes são obrigatórias.
- Digest idempotente de atualização inclui Record, Event, expectedVersion e expectedDigest.
- Repetição idêntica retorna o resultado anterior com replayed=true.
- Reuso da chave com payload ou precondições diferentes gera conflito.

### 3.4 Canonicalização e integridade

- Canonicalização JCS/RFC 8785 para valores JSON/I-JSON.
- Ordenação de propriedades por unidades de código UTF-16.
- Serialização numérica ECMAScript e rejeição de Unicode inválido, números não finitos e estruturas não JSON.
- SHA-256 do Record canônico é o digest de estado.
- beforeDigest e afterDigest são verificados em cada transição.
- changeSet é aplicado por JSON Pointer, com verificação de before e rejeição de caminhos duplicados.
- Proteção contra mutação de protótipo por caminho \`__proto__\`.

### 3.5 Replay e checkpoints

- Replay integral reconstitui Record desde o primeiro Event e valida sequência, versões, digest encadeado, changeSet e estado corrente.
- Checkpoints guardam Record, versão, sequência e digest.
- Verificação de checkpoint compara conteúdo canônico e Event correspondente.
- replayFromCheckpoint valida o checkpoint e reaplica apenas Events posteriores.
- Checkpoint ausente/inválido provoca fallback para replay integral.
- O Event Store permanece fonte histórica; checkpoints não substituem nem apagam Events.

**Limite de confiança:** replay a partir de checkpoint confia no estado do checkpoint previamente validado e não reaudita Events anteriores a cada execução. Para auditoria integral do histórico, usar \`replay(recordId)\`.

### 3.6 Backup e restauração

- \`backupTo(destination)\` usa a API online backup de SQLite, sem copiar manualmente um arquivo aberto e seus WAL/SHM.
- Teste cria backup, abre a cópia como novo store e valida Record por replay.
- O procedimento de recuperação recomendado é restaurar a cópia consistente em caminho local controlado, abrir como store e executar replay integral antes de torná-la ativa.

## 4. Arquivos principais

- \`packages/lucidity-contract/src/v2-store.mjs\`
- \`packages/lucidity-contract/src/v2-store.d.mts\`
- \`packages/lucidity-contract/src/v2-store.test.mjs\`
- \`packages/lucidity-contract/package.json\` — subpath \`./v2-store\` e runtime mínimo.
- \`packages/lucidity-contract/README.md\`
- \`.github/workflows/lucidity-v2-contract-validation.yml\`

A API do store é exportada por subpath explícito e não é adicionada ao export raiz V1. Os schemas normativos V0.3 não foram alterados.

## 5. Evidência de CI

Run final: https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51050109244

- Schemas/fixtures: 21/21 aprovados.
- Núcleo Record/Event: 24/24 aprovados.
- Registry/Event Store/recovery: 15/15 aprovados.
- TypeScript: aprovado.
- Workflow: SUCCESS.

A suíte V1 é executada separadamente e continua informativa: 5/7 passaram, com duas falhas legadas conhecidas ligadas à fixture HNK_APPROVED sem canonDecision. Essas falhas não foram alteradas incidentalmente nem ocultadas; não bloqueiam o gate V2.

## 6. Pull requests integrados

- PR #101 — implementação inicial de Registry/Event Store: merge commit \`755cd1be4bb31b56df677014afd6286640c48368\`.
- PR #102 — declarações públicas e hardening de testes: merge commit \`e085118d9579b6bc634464eeee811310e8389f58\`.
- PR #103 — encapsulamento SQLite, append-only robusto e idempotência: integrado antes da Etapa de recuperação.
- PR #105 — replay por checkpoint e backup consistente: merge commit \`1a0eae6dafbb7c68acafa54a671eb03aac6e8f78\`.

O PR #104 foi fechado sem merge por ter sido criado a partir de uma base não alinhada ao HEAD principal; o conteúdo foi reaplicado corretamente no PR #105.

## 7. Salvaguardas e fora do escopo

- DEC-011 e schemas Record/Event V0.3 permanecem inalterados.
- Lucidity V1 permanece preservada.
- Não houve migração V1→V2, escrita dupla, rollout ou desativação V1.
- Não houve Bridge, Telemetry, APIs, UI ou integração de consumidores.
- Não foi implementada replicação distribuída ou unicidade entre arquivos SQLite independentes.
- Nenhuma decisão canônica, autoridade humana ou estado epistêmico é criado automaticamente.
- O banco operacional não é gravado automaticamente no GitHub.

## 8. Estado geral e próximo gate

**Etapa 3:** concluída no escopo da DEC-013.

**F-01:** permanece aberto. A conformidade sistêmica depende de etapas futuras de integração com runtime/Bridge/Telemetry/consumidores e do plano de migração, que exigem autorizações independentes.

**Etapa 4:** não autorizada — preparar proposta específica antes de implementar integração.

**Etapa 5:** não autorizada — migração e rollout dependem de proposta e autorização próprias.

## 9. Fontes técnicas

- Node.js v22.21.0 SQLite API: https://nodejs.org/download/release/v22.21.0/docs/api/sqlite.html
- RFC 8785 — JSON Canonicalization Scheme: https://www.rfc-editor.org/rfc/rfc8785.html
