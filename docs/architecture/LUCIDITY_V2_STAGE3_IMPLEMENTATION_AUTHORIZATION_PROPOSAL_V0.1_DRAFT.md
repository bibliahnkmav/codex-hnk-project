# Lucidity V2 — Proposta de autorização da Etapa 3: Registry e Event Store V0.1

- **Data:** 2026-12-22
- **Estado:** PROPOSTA — AGUARDA DECISÃO EXPLÍCITA DO PROPRIETÁRIO
- **Base normativa:** DEC-2026-12-22-011 — contrato Record/Event V0.3
- **Autorização anterior:** DEC-2026-12-22-012 — Etapas 1 e 2
- **Pré-requisitos:** Etapa 1 (schemas/fixtures) e Etapa 2 (tipos e núcleo) concluídas com gates V2 aprovados
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Pacote de referência:** `packages/lucidity-contract`

## 1. Objetivo

Submeter autorização delimitada para implementar a camada operacional responsável por identidade global de Records, append-only de Events e consistência transacional entre estado corrente do Record e seu histórico de eventos.

A Etapa 3 deverá transformar as invariantes documentadas no contrato V0.3 em operações verificáveis, sem integrar ainda Bridge, Telemetry, APIs, UI, consumidores ou executar migração V1→V2.

## 2. Evidência de partida

1. DEC-011 aprovou normativamente Record/Event V0.3 no escopo documental.
2. Etapa 1 validou schemas Draft 2020-12 e fixtures: 21 testes aprovados.
3. Etapa 2 publicou tipos públicos, parsing e validação V2 aditivos; CI final registrou 21 testes de schema, 24 testes de núcleo e TypeScript aprovado.
4. O núcleo atual `src/v2.mjs` valida e faz parsing com Ajv fornecido pelo consumidor. Não implementa persistência, registry global, transações, event store, replay ou checkpoints.
5. O contrato V0.3 define eventos append-only, sequência, changeSet e digests; a implementação operacional desses invariantes permanece pendente.
6. A API e os testes V1 devem continuar preservados. As duas falhas informativas legadas seguem fora do escopo.

**Limite da evidência:** a proposta é baseada nos artefatos V2 e nos resultados documentados das Etapas 1–2. Não afirma que exista infraestrutura de banco, store ou consumidor V2 já implantado.

## 3. Escopo solicitado

### 3.1 Registry global de identidade

- Definir e implementar alocação/registro único de `recordId` e `eventId` no escopo do store.
- Impedir colisões sob concorrência, inclusive entre processos ou instâncias que compartilhem o mesmo backend.
- Garantir que `subjectId` não seja usado como `recordId` e que identidade de Record seja independente de identidade de sujeito.
- Definir o comportamento de tentativa repetida: mesma operação idempotente quando houver chave idempotente correspondente; conflito explícito quando a mesma identidade for reutilizada com conteúdo incompatível.
- Tornar explícito o escopo da unicidade: global dentro de uma instância lógica de repositório/store, não uma alegação universal entre instalações independentes.
- Não criar IDs, subjects ou proveniência por inferência sem regra aprovada.

### 3.2 Event Store append-only

- Registrar eventos imutáveis; operações de atualização não poderão sobrescrever ou apagar eventos já aceitos.
- Validar Event V2 pelo núcleo da Etapa 2 antes da gravação.
- Vincular cada evento ao Record correto e à versão anterior esperada.
- Impor sequência monotônica por Record, sem lacunas ou duplicações dentro da transação aceita.
- Verificar `beforeVersion`, `afterVersion`, `beforeDigest` e `afterDigest` contra o estado persistido.
- Aplicar `changeSet` de forma determinística e conferir o resultado contra o Record resultante validado.
- Gravar evento e novo estado do Record atomicamente: ou ambos são confirmados, ou nenhum é.
- Rejeitar atualização concorrente baseada em versão/digest obsoleto, retornando conflito estruturado; não resolver por last-write-wins.
- Preservar ator, motivo, referências, timestamp, correlação e causalidade recebidos, sem fabricar decisões ou justificativas.

### 3.3 Idempotência e integridade

- Definir chave idempotente explícita por comando/operação de escrita, com escopo e retenção documentados.
- Repetição da mesma chave e mesmo payload deve retornar o resultado original sem duplicar evento.
- Reutilização da mesma chave com payload diferente deve produzir conflito.
- Não deduzir idempotência apenas pelo texto de `reason`, timestamp ou igualdade parcial do payload.
- Definir canonicalização e cálculo de digest exatamente conforme contrato V0.3; não introduzir algoritmo ou formato alternativo silenciosamente.
- Distinguir digest de conteúdo do Record de digest de evento e documentar a representação exata sobre a qual cada digest é calculado.

### 3.4 Replay e reconstrução

- Implementar replay determinístico dos eventos aceitos para reconstruir o estado do Record.
- Validar sequência, continuidade de versão, digest anterior/posterior e operações de changeSet durante replay.
- Interromper replay no primeiro evento inconsistente, sem apresentar estado parcial como íntegro.
- Comparar estado reconstruído com o estado corrente persistido.
- Produzir diagnóstico estruturado de divergência e posição do último evento íntegro.
- Replay não altera autoridade, revisão ou estado epistêmico; apenas reaplica eventos registrados.

### 3.5 Snapshots e checkpoints

- Propor snapshots/checkpoints como otimização de leitura e recuperação, nunca como substitutos do histórico append-only.
- Vincular cada checkpoint ao `recordId`, versão, sequência do evento, digest e versão do schema.
- Verificar checkpoint antes de usá-lo; se inválido, reconstruir a partir de uma origem íntegra ou falhar de modo explícito.
- Manter caminho de replay integral para auditoria e comparação.
- Não compactar nem eliminar eventos históricos nesta etapa.

### 3.6 Portabilidade do armazenamento

- Definir uma interface de persistência desacoplada do domínio, com operações transacionais claramente especificadas.
- Selecionar implementação de referência somente após comparar opções compatíveis com execução local e GitHub-first.
- Não introduzir serviço externo obrigatório, conta SaaS, banco gerenciado ou aplicativo externo como requisito para consultar o repositório.
- Se a atomicidade entre estado e eventos não puder ser garantida pelo backend escolhido, a implementação deve parar e apresentar alternativa; não simular transação com gravações independentes.
- A decisão de backend e formato de persistência será explicitada antes de codificação dependente de tecnologia.

## 4. Entregáveis propostos

1. Especificação operacional curta das invariantes e transições de escrita.
2. Interface de storage/transaction e contrato de erros/conflitos.
3. Registry de IDs com unicidade concorrente dentro do store.
4. Event Store append-only com transação atômica Record+Event.
5. Implementação de idempotência e controle otimista de concorrência.
6. Replay determinístico e verificador de integridade.
7. Snapshot/checkpoint verificável, sem exclusão de eventos.
8. Testes unitários e de integração com concorrência, falhas injetadas, duplicação, corrupção, replay e recuperação.
9. CI isolado V2, sem misturar falhas legadas V1.
10. Relatório de execução, limites, riscos e evidências reproduzíveis.

## 5. Estratégia de implementação sugerida

A Etapa 3 deverá ser executada em incrementos curtos, com critérios de parada:

- **3A — Contrato operacional e backend:** fechar interface transacional, formato de persistência, escopo de unicidade e política de digest antes de implementar.
- **3B — Registry e escrita atômica:** alocar IDs, gravar Record inicial e evento de criação; depois atualizar Record com evento atômico, controle de versão e idempotência.
- **3C — Replay e integridade:** reconstrução determinística, verificação de cadeia de digests e diagnóstico de inconsistências.
- **3D — Checkpoints:** snapshots verificáveis e recuperação com replay, preservando todos os eventos.

Cada incremento terá testes e evidência CI antes do próximo. Se a escolha do backend exigir alteração normativa, será apresentada nova proposta ao proprietário; não alterar DEC-011 ou schemas por conveniência de implementação.

## 6. Critérios de aceite

1. Dois Records diferentes não podem obter o mesmo `recordId` no mesmo store, inclusive sob concorrência.
2. `subjectId` nunca substitui `recordId`.
3. Cada escrita aceita gera evento append-only e estado corrente coerentes na mesma transação.
4. Falha entre etapas de gravação não deixa Record sem evento nem evento sem estado correspondente.
5. Eventos não podem ser editados ou apagados pela API operacional.
6. Sequência, versão e digests inconsistentes são rejeitados.
7. Escrita concorrente obsoleta retorna conflito, sem sobrescrita silenciosa.
8. Repetição idempotente não duplica eventos; chave reutilizada com conteúdo diferente conflita.
9. Replay integral reproduz o mesmo estado e detecta adulteração/ruptura.
10. Checkpoint inválido não é confiado; replay integral continua possível.
11. Testes de falha, concorrência e recuperação passam no CI V2.
12. API, runtime, schemas e testes V1 permanecem preservados.
13. Relatório identifica backend, limites de atomicidade, garantias reais e lacunas.
14. Nenhum consumidor, serviço externo obrigatório ou migração V1 é introduzido.

## 7. Fora do escopo

- Alterar schemas ou semântica normativa Record/Event V0.3.
- Modificar ou reinterpretar Lucidity V1.
- Bridge, Telemetry, APIs públicas, UI ou integração com consumidores.
- Migração de dados V1→V2, escrita dupla, rollout, rollback de produção ou desativação V1.
- Sincronização distribuída entre repositórios/instalações independentes.
- Replicação multi-região, consenso distribuído ou garantias de disponibilidade não oferecidas pelo backend escolhido.
- Autorização doutrinária/canônica, aprovação humana automatizada ou alteração de conteúdo epistêmico.
- Excluir, compactar ou reescrever eventos históricos.
- Declarar F-01 encerrado: as Etapas 4 e 5 ainda serão necessárias para integração e migração.

## 8. Riscos e decisões que precisam ser fechadas em 3A

- **Backend:** GitHub como fonte documental não fornece, por si só, transação de domínio Record+Event. A implementação operacional precisará de um backend local ou de persistência com transação real. A proposta não presume que commits de arquivos individuais sejam uma transação adequada.
- **Execução local e GitHub-first:** comparar armazenamento local transacional embutido e alternativas sem serviço externo obrigatório. Qualquer opção deverá permitir backup/exportação e inspeção dos artefatos pelo repositório.
- **Digest:** confirmar na especificação V0.3 a representação canônica exata para Record/Event e garantir que o runtime não use serialização incidental.
- **Escopo de unicidade:** unicidade dentro do store/repositório lógico; não prometer unicidade universal sem autoridade central.
- **Atomicidade:** testes de falha devem demonstrar rollback real, não apenas simular sucesso.
- **Retenção de idempotência:** definir política sem apagar evidência de eventos aceitos.

## 9. Salvaguardas

- DEC-011 e schemas V0.3 permanecem normativos e inalterados.
- Etapas 1 e 2 permanecem concluídas e V1 preservada.
- Nenhuma escrita em dados reais ou migração V1 nesta etapa.
- O aplicativo consumidor não é pré-requisito para o repositório avançar.
- A arquitetura deve priorizar operação local, inspeção e portabilidade; serviços externos são opcionais, nunca requisito implícito.
- Toda mudança será rastreada por commit, testes e relatório.
- Achados que demandem mudança normativa, integração ou ampliação de escopo suspendem a execução até nova decisão.

## 10. Texto de decisão submetido

> **Proposta de decisão — AUTORIZAR ETAPA 3:** autorizo a implementação delimitada do Registry de identidade e Event Store operacional Lucidity V2, incluindo interface de persistência transacional, unicidade de IDs no escopo do store, escrita atômica de Record+Event, append-only, controle de versão/digest e concorrência, idempotência, replay determinístico, verificação de integridade e snapshots/checkpoints verificáveis, com testes e CI isolados. A escolha do backend deverá ser justificada e compatível com operação local, portabilidade e inspeção GitHub-first, sem serviço externo obrigatório. DEC-011, schemas V0.3 e Lucidity V1 devem permanecer inalterados. Esta autorização não permite Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla, rollout ou desativação V1. Se atomicidade real ou alinhamento normativo não puderem ser garantidos, a execução deve parar e submeter nova proposta. As Etapas 4 e 5 exigem autorização específica.

## 11. Decisão pendente e próximo gate

- **Etapa 1:** concluída — schemas/fixtures validados.
- **Etapa 2:** concluída — tipos e núcleo Record/Event implementados; gates V2 aprovados.
- **Etapa 3:** proposta preparada; aguarda decisão explícita do proprietário.
- **Etapa 4:** não autorizada — integração Bridge, Telemetry, APIs e consumidores.
- **Etapa 5:** não autorizada — migração e rollout.
- **F-01:** permanece aberto até comprovação sistêmica entre contrato, runtime e consumidores.

**A decisão solicitada é somente sobre a Etapa 3.** A aprovação desta proposta não autoriza automaticamente as Etapas 4 e 5.
