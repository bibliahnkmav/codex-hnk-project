# Lucidity V2 — Proposta de autorização da Etapa 2: tipos e núcleo Record/Event V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA — AGUARDA DECISÃO DO PROPRIETÁRIO
- **Base normativa:** DEC-2026-12-22-011
- **Contrato:** Lucidity V2 Record/Event V0.3
- **Pré-requisito concluído:** Etapa 1 — validação formal Draft 2020-12 (21 testes V2 aprovados)
- **Repositório:** `bibliahnkmav/codex-hnk-project`

## 1. Objetivo

Submeter autorização delimitada para implementar os tipos públicos e a camada central de parsing, serialização e validação de Records e Events V2, alinhados aos schemas normativos V0.3.

A Etapa 2 transforma o contrato estrutural já validado em uma interface de código utilizável pelo núcleo do pacote `packages/lucidity-contract`. Não implementa persistência, event store, regras globais transacionais, integração de consumidores ou migração.

## 2. Evidência de partida

- DEC-2026-12-22-011 aprovou normativamente os schemas Record/Event V0.3 no escopo documental.
- A Etapa 1 validou ambos os schemas contra JSON Schema Draft 2020-12, resolveu a referência Event→Record e concluiu 21 testes V2 sem falhas.
- O pacote atual publica `packages/lucidity-contract/src/index.mjs` pela raiz de exports e mantém a suíte V1 em `src/index.test.mjs`.
- A validação V2 da Etapa 1 está isolada em `src/v2-schema.test.mjs`; não representa runtime V2.
- A suíte legada V1 teve duas falhas informativas registradas no relatório da Etapa 1. Elas permanecem fora deste escopo e não devem ser corrigidas incidentalmente.

## 3. Escopo solicitado

### 3.1 Tipos públicos V2

- Definir tipos TypeScript públicos para Record V2 e Event V2, refletindo os schemas V0.3.
- Representar enums normativos como unions fechadas, sem enfraquecê-los com `| string`.
- Representar campos condicionais e estruturas discriminadas de modo que os tipos não prometam validade que só pode ser determinada em runtime.
- Tipar referências, proveniência, dimensões epistêmicas, revisão, decisão de autoridade, lifecycle, eventos e operações de changeSet conforme o contrato aprovado.
- Manter nomes e exports V1 existentes; introduzir exports V2 explícitos e versionados, sem substituir silenciosamente interfaces legadas.
- Documentar a diferença entre validade estática de tipos e validade estrutural efetiva de uma instância JSON.

### 3.2 Núcleo de parsing e validação

- Implementar funções V2 explícitas para validar Records e Events em runtime, usando os schemas V0.3 como fonte de validação.
- Fornecer resultados tipados de validação, com erros estruturados que identifiquem o objeto e os caminhos/problemas reportados pelo validador.
- Separar validação de Record, validação de Event e validação de envelope quando aplicável; não inventar validadores de migração.
- Garantir que parsing não altere, complete, normalize ou promova silenciosamente o conteúdo recebido.
- Preservar a distinção entre ausência de uma propriedade e um estado explicitamente declarado, inclusive a regra de que ausência de chave em eixo não significa ABSENT.
- Não criar decisões de autoridade, canonRef, proveniência, revisão ou timestamps por default.
- Não inferir identidade de Record a partir de subjectId/subjectType.

### 3.3 Testes

- Testar os tipos/exportações por compilação TypeScript em ferramenta e versão justificadas.
- Testar Records e Events válidos e inválidos usando as fixtures V0.3 existentes.
- Testar condicionais críticas: HNK_APPROVED e autoridade TW; review/outcome; REVOKED/SUPERSEDED; eventos de criação/atualização; changeSet; sequência e digests.
- Testar que entradas inválidas são rejeitadas e que a validação não modifica o objeto de entrada.
- Testar que exports V1 e comportamento legado permanecem intactos.
- Manter resultados V1 separados dos gates V2; não mascarar falhas legadas.

## 4. Arquivos e superfícies candidatas

A implementação deverá confirmar os caminhos no HEAD antes de alterar qualquer arquivo. Superfícies previstas:

- `packages/lucidity-contract/src/` — módulos V2 de tipos, validação e exports.
- `packages/lucidity-contract/package.json` — scripts e exports, se necessários e sem quebrar consumidores V1.
- `packages/lucidity-contract/tsconfig.json` ou configuração mínima equivalente — somente se necessária para verificar tipos.
- `packages/lucidity-contract/src/*v2*.test.*` — testes isolados V2.
- `packages/lucidity-contract/README.md` — instruções V2 e separação explícita V1/V2.

Não se presume que todos esses arquivos existam; qualquer nova dependência ou configuração deverá ser justificada e fixada em versão. Não alterar os schemas normativos V0.3 nesta etapa.

## 5. Fora do escopo

- Alterar semântica, campos, enums, obrigatoriedade ou invariantes dos schemas V0.3.
- Modificar, reescrever ou adaptar o runtime V1 para aparentar conformidade V2.
- Alterar registros históricos, dados, fixtures V1 ou decisões de autoridade.
- Implementar registry global/transacional, persistência, event store, append-only operacional, concorrência, replay, idempotência, snapshots ou checkpoints.
- Implementar Bridge, Telemetry, APIs, UI, integrações ou consumidores.
- Implementar matriz executável ou migrador V1→V2.
- Executar migração, escrita dupla, rollout, rollback operacional ou desativação V1.
- Corrigir as duas falhas informativas da suíte V1 identificadas na Etapa 1; tratar isso em proposta própria, se necessário.

## 6. Critérios de aceite

1. Tipos públicos Record/Event refletem os schemas V0.3 e preservam vocabulários fechados.
2. Compilação de tipos e testes são reproduzíveis por comandos documentados.
3. Funções de validação V2 validam instâncias contra os schemas normativos exatos.
4. Fixtures válidas são aceitas e inválidas rejeitadas, incluindo condicionais críticas.
5. Parsing/validação não modifica, completa ou promove silenciosamente os dados.
6. Exports V1 existentes e sua superfície pública permanecem preservados.
7. A suíte V2 passa no CI em gate identificável; a suíte V1 é relatada separadamente.
8. Relatório registra arquivos alterados, dependências, resultados, cobertura, limitações e riscos.
9. Nenhum schema normativo, dado histórico, runtime V1 ou consumidor externo é alterado.

Se um requisito de implementação parecer exigir alteração do contrato normativo, o trabalho deve parar e apresentar proposta de revisão normativa; não corrigir o contrato silenciosamente.

## 7. Salvaguardas

- V1 continua preservada e não será reinterpretada.
- Os schemas Record/Event V0.3 aprovados permanecem inalterados.
- A implementação deve ser aditiva, isolada e versionada.
- Não declarar F-01 encerrado: a Etapa 2 cobre tipos e núcleo, não runtime/Bridge/Telemetry/consumidores.
- O app consumidor não é pré-requisito para o avanço do repositório.
- Toda mudança será rastreável por commit e acompanhada de testes e relatório.
- Achados fora do escopo serão registrados como pendências, sem ampliar a autorização por inferência.

## 8. Texto de decisão submetido

> **Proposta de decisão — AUTORIZAR ETAPA 2:** autorizo a implementação de tipos públicos e do núcleo de parsing/validação de Lucidity V2 Record/Event, estritamente alinhados aos schemas normativos V0.3, no pacote `packages/lucidity-contract`, incluindo testes automatizados, verificação de tipos, exports V2 explícitos, documentação e CI isolados. A implementação deve ser aditiva, preservar integralmente a superfície e os testes V1 e não alterar os schemas normativos. Esta autorização não permite implementar registry/event store ou invariantes globais transacionais, Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla, rollout ou desativação V1. Qualquer mudança normativa ou avanço para as Etapas 3–5 exige nova submissão e autorização explícita.

## 9. Decisão pendente e próximo gate

- **Etapa 1:** concluída; 21 testes V2 aprovados.
- **Etapa 2:** proposta preparada; aguarda autorização explícita.
- **Etapa 3:** planejada, não autorizada — invariantes operacionais e event store.
- **Etapa 4:** planejada, não autorizada — runtime integrado, Bridge, Telemetry e consumidores.
- **Etapa 5:** não autorizada — migração e rollout.
- **F-01:** permanece aberto até comprovação de conformidade entre contrato, runtime e consumidores.
