# Lucidity V2 — Plano de especificação e migração V0.2 (DRAFT)

- **Data:** 2026-12-21
- **Estado:** PLANO DOCUMENTAL — NÃO NORMATIVO; CONTRATO LUCIDITY V2 V0.3 APROVADO NORMATIVAMENTE
- **Base decisória:** DEC-2026-12-21-009
- **Base técnica:** auditoria T04, achado F-01
- **Escopo:** preparar especificação e plano de migração; não implementar.

## 1. Objetivo

Definir o trabalho necessário para projetar Lucidity V2 como contrato normativo único, resolvendo a divergência documentada entre o JSON Schema Lucidity V1 e o runtime V1, sem sobrescrever ou reinterpretar silenciosamente os artefatos e registros históricos V1.

Este documento organiza a elaboração da especificação. Não é ainda a especificação normativa V2 e não decide campos finais, semântica, formatos ou mapeamentos não comprovados.

## 2. Evidência de partida

A auditoria T04 registra que o schema V1 exige:
- `id`;
- `kind`;
- `statement`;
- `status`;
- `provenance`;
- `epistemic`;
- `audit`.

A mesma auditoria registra que o runtime V1 emite:
- `schemaVersion`;
- `subjectId`;
- `subjectType`;
- `state`;
- `axes`;
- referências específicas (`sourceRefs`, `practiceRefs`, `evidenceRefs`, `interpretationRefs`, `contestationRefs`, `reviewRefs`, `canonRefs`);
- `provenance`.

A auditoria também registra que os testes existentes verificam o runtime isoladamente e não validam instâncias contra o JSON Schema. O README descreve identidade, statement, proveniência e audit version, enquanto o runtime permite registros sem proveniência e não cria metadados de auditoria.

**Limite da evidência:** os fatos acima são transcritos da auditoria T04. A localização exata dos artefatos e a implementação atual deverão ser revalidadas diretamente no HEAD antes de fechar a especificação. A primeira tentativa de recuperação dos caminhos citados não retornou os arquivos; portanto, este plano não afirma inspeção direta atual do código.

## 3. Princípios de projeto

1. **Contrato único:** schema, runtime, tipos, documentação e consumidores deverão expressar a mesma versão e semântica.
2. **Versionamento explícito:** V2 será identificável como versão incompatível quando houver quebra de contrato.
3. **Preservação V1:** manter schema, runtime, documentação, fixtures e registros históricos V1 rastreáveis; não sobrescrever conteúdo histórico.
4. **Migração auditável:** toda transformação deverá registrar origem, destino, versão da regra, resultado e eventuais perdas/ambiguidades.
5. **Sem promoção automática:** migração técnica não altera autoridade, estado canônico, aprovação humana ou valor epistêmico.
6. **Validação real:** instâncias produzidas pelo runtime V2 deverão ser validadas pelo schema V2, com testes de conformidade.
7. **Compatibilidade declarada:** leitura V1, escrita V1, leitura V2, escrita V2 e migração serão capacidades separadas.
8. **Falha segura:** dados inválidos ou não migráveis não poderão ser apresentados como registros V2 válidos.

## 4. Etapas de elaboração

### Fase A — Revalidar baseline e inventariar dependências

- localizar os artefatos V1 no HEAD atual;
- confirmar schema, runtime, tipos, README, exports e testes;
- localizar todos os consumidores internos e externos identificáveis;
- identificar persistência, APIs, jobs, fixtures, dados e fluxos de promoção que dependam do contrato;
- registrar commit SHA, caminhos e evidências.

**Saída:** inventário V1 com cobertura e lacunas explícitas.

### Fase B — Definir semântica e contrato V2

**Situação em 2026-12-21:** proposta conceitual V0.1 publicada em `LUCIDITY_V2_CONCEPT_AND_V1_MAPPING_V0.1_DRAFT.md`; Record/Event separados, dimensões independentes e matriz preliminar V1→V2. A proposta permanece NÃO NORMATIVA e aguarda decisão do proprietário. A matriz ainda não é executável nem completa.

- definir identidade do registro e do sujeito;
- definir tipo/espécie do objeto e conteúdo declarativo;
- definir estado de ciclo de vida sem confundi-lo com autoridade, epistemologia ou aprovação;
- definir proveniência e referências tipadas;
- definir campos de epistemologia, auditoria e revisão, caso sejam mantidos;
- definir vocabulários fechados, extensibilidade e campos obrigatórios;
- documentar invariantes e transições permitidas.

**Saída:** especificação normativa V2 e JSON Schema correspondente.

### Fase C — Matriz de correspondência V1→V2

Para cada campo V1 e conceito do runtime/schema:
- origem e significado confirmado;
- destino V2;
- regra de transformação;
- cardinalidade e nulabilidade;
- default permitido (se houver);
- tratamento de ausência;
- perda ou ambiguidade;
- decisão humana necessária.

Nenhum campo poderá ser mapeado apenas por semelhança nominal. Campos sem correspondência deverão ser preservados em envelope histórico ou classificados como não migráveis até decisão explícita.

**Saída:** matriz completa, incluindo casos sem mapeamento automático.

### Fase D — Estratégia de coexistência e migração

Avaliar, com base no inventário:
- leitura de V1 e V2 em paralelo;
- escrita apenas em V2 após gate de liberação;
- migração em lote versus sob demanda;
- execução idempotente e reprocessamento;
- relatório de migração e quarentena de registros inválidos;
- rollback sem perda dos originais;
- política para consumidores ainda dependentes de V1.

**Saída:** plano operacional de migração, sem executar migração nesta fase.

### Fase E — Validação e testes

Especificar testes para:
- instâncias válidas e inválidas do schema;
- equivalência entre runtime e schema;
- campos obrigatórios e enums;
- proveniência ausente ou incompleta;
- referências inexistentes ou malformadas;
- estados e transições inválidas;
- round-trip quando aplicável;
- migração determinística, idempotente e rastreável;
- preservação integral dos registros de origem;
- bloqueio de promoção/consumo quando a validação falhar.

**Saída:** matriz de testes e critérios de aceite; nenhuma execução alegada antes de ocorrer.

## 5. Decisões ainda necessárias no desenho V2

A decisão DEC-009 fixa a direção de versionamento, mas não escolhe a semântica final dos campos. A especificação deverá trazer propostas justificadas para:
- identidade do registro versus identidade do sujeito;
- relação entre `kind` e `subjectType`;
- relação entre `status` e `state`;
- modelagem de `statement` e `axes`;
- separação entre epistemologia, auditoria e revisão;
- estrutura de proveniência e referências;
- compatibilidade com registros sem proveniência;
- política de extensibilidade e evolução futura.

Essas propostas serão submetidas à aprovação do proprietário antes de se tornarem contrato normativo.

## 6. Critérios para considerar o plano técnico pronto para aprovação

- inventário de artefatos e consumidores com evidência verificável;
- semântica V2 documentada sem colisões entre estado, autoridade e epistemologia;
- schema e runtime propostos alinhados;
- matriz V1→V2 completa ou com exceções explicitamente não migráveis;
- coexistência, migração, rollback e quarentena definidos;
- testes e critérios de aceite especificados;
- riscos, dependências e mudanças incompatíveis declarados;
- lista de arquivos e componentes que seriam alterados na implementação.

## 7. Fora do escopo desta versão

- alteração de código, schemas, tipos, APIs ou dados;
- migração de registros reais;
- mudança de decisões canônicas ou de autoridade;
- remediação automática de F-02 a F-07;
- certificação da T04 ou declaração de Lucidity operacional.

## 8. Próximo passo

A Fase A foi concluída parcialmente, com cobertura e lacunas registradas no relatório de baseline. A Fase B publicou a especificação técnica candidata V0.3, schemas Record/Event V2 V0.3 e catálogo JSON de regras V1→V2 V0.2. Todos permanecem DRAFT NÃO NORMATIVOS e aguardam deliberação do proprietário. O catálogo não é migrador executável. A consolidação documental não autoriza implementação, alteração de V1 ou migração.

**Estado:** documentação candidata V2 publicada; contrato normativo, implementação, migração e testes ainda não realizados.


## 9. Atualização de planejamento — V0.3 (2026-12-22)

A revisão semântica do F-01 foi aprovada para consolidação documental. Foram preparados:
- especificação técnica candidata Lucidity V2 V0.3;
- schemas candidatos Record/Event V2 V0.3;
- catálogo de regras de migração V1→V2 V0.2;
- regras explícitas para revisão rejeitada/reaberta, autoridade revogada, supersessão, IDs namespaced, changeSet determinístico, replay e envelope de migração com digest byte/canônico separados.

**Estado:** revisão crítica cruzada concluída com correções documentais pontuais publicadas. A V0.3 permanece não normativa e não implementada; não houve validação formal Draft 2020-12 nem testes de runtime. Próximo gate: deliberação do proprietário sobre aprovação normativa; autorização de implementação permanece separada.


## 10. Atualização decisória — aprovação normativa V0.3 (2026-12-22)

A especificação Lucidity V2 V0.3 e os schemas Record/Event V0.3 foram aprovados normativamente pelo proprietário por meio da DEC-2026-12-22-011, exclusivamente como contrato documental. O catálogo de regras de migração V1→V2 V0.2 permanece DRAFT NÃO NORMATIVO e não executável.

A aprovação não autoriza implementação de runtime, Bridge, Telemetry, tipos, APIs, UI, alteração de V1, migração de dados ou rollout. Essas etapas dependem de autorização separada. F-01 permanece aberto até que a conformidade entre contrato, runtime e consumidores seja implementada e comprovada.


## 11. Proposta de implementação incremental — 2026-12-22

Foi publicada a proposta `LUCIDITY_V2_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`. Recomenda-se solicitar autorização inicial somente para a Etapa 1: validação formal Draft 2020-12 dos schemas Record/Event V0.3, fixtures positivas/negativas e testes automatizados isolados em `packages/lucidity-contract`. As Etapas 2–5 permanecem planejadas e não autorizadas. A proposta não permite alteração normativa, modificação de V1, runtime, integração de consumidores, migração ou rollout. A decisão do proprietário sobre a Etapa 1 permanece pendente.


## 12. Resultado da Etapa 1 — validação formal V0.3 (2026-12-22)

A Etapa 1 foi executada após autorização explícita do proprietário. Ajv 8.17.1 com ajv-formats 3.0.1 validou Record/Event V0.3 contra Draft 2020-12; a referência externa Event→Record foi resolvida. A suíte V2 concluiu com 21 testes aprovados e 0 falhas, incluindo 10 fixtures Record e 8 fixtures Event. Workflow: https://github.com/bibliahnkmav/codex-hnk-project/actions/runs/51044031216.

A suíte legada V1 foi executada separadamente e apresentou 5 aprovações e 2 falhas relacionadas à exigência de `canonDecision` para HNK_APPROVED e à expectativa de mensagem de erro. Nenhum código ou teste V1 foi alterado; a pendência está descrita no relatório específico.

**Estado:** Etapa 1 concluída para validação formal e fixtures V2. Os schemas normativos permanecem intactos. F-01 continua aberto quanto a runtime e consumidores. Etapa 2 (tipos/núcleo), Etapas 3–5, migração e rollout permanecem não autorizados.


## 13. Proposta da Etapa 2 — tipos públicos e núcleo Record/Event (2026-12-22)

Após a conclusão da Etapa 1, foi preparada a proposta `LUCIDITY_V2_STAGE2_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`. Ela submete à decisão do proprietário a implementação aditiva de tipos públicos V2 e funções centrais de parsing/validação Record/Event alinhadas aos schemas normativos V0.3, com testes, verificação de tipos, exports explícitos e CI isolado.

A proposta preserva a superfície V1, não altera os schemas V0.3 e não inclui registry transacional, event store, invariantes globais operacionais, Bridge, Telemetry, APIs, UI, consumidores, migração ou rollout. As duas falhas informativas da suíte V1 registradas na Etapa 1 permanecem fora do escopo.

**Estado:** proposta documental publicada; Etapa 2 aguarda autorização explícita. Etapas 3–5 permanecem não autorizadas. F-01 continua aberto.


## 14. Resultado da Etapa 2 — tipos e núcleo Record/Event (2026-12-22)

O proprietário autorizou explicitamente a Etapa 2 por `AS`, conforme a proposta publicada em `LUCIDITY_V2_STAGE2_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`.

A implementação foi iniciada de forma aditiva em `packages/lucidity-contract`:
- tipos TypeScript públicos V2 em `src/v2.d.mts`, com vocabulários fechados, estados de autoridade/revisão condicionais e restrição de ator humano nos eventos de decisão de autoridade/reabertura de revisão;
- API de validação/parsing em `src/v2.mjs`, exportada por `src/index.mjs` sem substituir exports V1;
- fábrica de validadores que recebe Ajv configurado para Draft 2020-12 e os dois schemas normativos V0.3 exatos, sem adicionar dependência runtime implícita;
- testes automatizados de validação e parsing usando as fixtures existentes;
- teste de compilação de tipos TypeScript;
- comandos dedicados no pacote e CI para schema, núcleo e tipos;
- documentação de uso e limites no README do pacote.

**Limites:** schemas V0.3 não foram alterados; V1 não foi reescrita; nenhuma persistência, registry, event store, Bridge, Telemetry, API, UI, consumidor, migração ou rollout foi incluído. A validação de instâncias depende do Ajv e dos schemas fornecidos pelo consumidor. O helper não normaliza nem muta valores.

**Estado:** Etapa 2 concluída no escopo autorizado. Workflow CI SUCCESS (run 31): 21 testes schema V2 e 24 testes de núcleo aprovados, TypeScript aprovado; suíte V1 informativa 5/7 com duas falhas legadas conhecidas. Relatório: `../audits/LUCIDITY_V2_STAGE2_CORE_IMPLEMENTATION_REPORT_2026-12-22.md`. DEC-012 e CHAT-036 registram autorização e execução. F-01 continua aberto quanto a runtime integrado e consumidores.


## 15. Proposta de autorização da Etapa 3 — Registry e Event Store (2026-12-22)

Após a conclusão da Etapa 2, foi publicada a proposta `LUCIDITY_V2_STAGE3_IMPLEMENTATION_AUTHORIZATION_PROPOSAL_V0.1_DRAFT.md`, registrada no CHAT-037.

A proposta submete para decisão específica a implementação de:
- registry com unicidade de `recordId` e `eventId` no escopo do store;
- Event Store append-only;
- transação atômica entre estado Record e Event;
- controle de sequência, versão, changeSet e digests;
- concorrência otimista e idempotência;
- replay determinístico e verificação de integridade;
- snapshots/checkpoints verificáveis, sem exclusão de eventos;
- interface de persistência e escolha justificada de backend.

A seleção de backend deverá garantir atomicidade real e priorizar execução local, portabilidade e inspeção GitHub-first, sem serviço externo obrigatório. Commits isolados de arquivos GitHub não serão tratados como transações de domínio.

**Estado:** proposta publicada; aguarda decisão explícita do proprietário. Etapas 4 e 5 continuam não autorizadas. A proposta não altera DEC-011, schemas V0.3 ou V1, e não autoriza Bridge, Telemetry, APIs, UI, consumidores, migração, escrita dupla ou rollout. F-01 permanece aberto.


## 16. Etapa 3 — Registry, Event Store, recuperação e backup (2026-12-22)

A Etapa 3 foi autorizada por AS e formalizada na DEC-2026-12-22-013. O backend de referência é SQLite local por \`node:sqlite\`, com Node.js 22.21.0 fixado no CI. A API nativa está em Stability 1.1 — Active development; o risco e a ausência de serviço externo obrigatório estão documentados na decisão.

**Entregas concluídas:**
- Registry transacional de IDs Record/Event por store.
- Event Store append-only, protegido contra UPDATE, DELETE e INSERT OR REPLACE.
- Escrita atômica Record+Event; rollback demonstrado após falha.
- Controle de concorrência por expectedVersion/expectedDigest.
- Idempotência vinculada ao payload e às precondições da atualização.
- JCS/RFC 8785, SHA-256 do estado e changeSet por JSON Pointer.
- Replay integral, replay por checkpoint validado e fallback para replay integral.
- Backup consistente via API online SQLite e teste de reabertura/restauração.
- Declarações TypeScript, README, testes e CI.

**Evidência final:** run 51050109244 — SUCCESS; 21 testes de schema, 24 do núcleo, 15 do Registry/Event Store/recovery e TypeScript aprovados. A suíte V1 informativa teve 5/7 aprovações e duas falhas legadas conhecidas, sem bloquear o gate V2.

**Pull requests integrados:** #101, #102, #103 e #105. O PR #104 foi fechado sem merge por base não alinhada; seu conteúdo foi reaplicado no #105.

Relatório: \`../audits/LUCIDITY_V2_STAGE3_REGISTRY_EVENT_STORE_IMPLEMENTATION_REPORT_2026-12-22.md\`.
Registro: \`../governance/chat-history/CHAT-2026-12-22-040-LUCIDITY-V2-STAGE3-RECOVERY-CLOSEOUT.md\`.

**Estado:** ETAPA 3 CONCLUÍDA NO ESCOPO DA DEC-013. O replay por checkpoint confia no checkpoint previamente validado como estado inicial; \`replay(recordId)\` continua disponível para auditoria integral. O banco SQLite é operacional local, não um arquivo Git sincronizado em tempo real.

**Limites:** F-01 permanece aberto até integração sistêmica. Etapa 4 (Bridge, Telemetry, APIs, UI e consumidores) e Etapa 5 (migração/rollout) não estão autorizadas. Próximo gate permitido: preparar proposta específica da Etapa 4, sem iniciar implementação.


## 17. Próximo gate — proposta Lucidity V2 Etapa 4A (2026-12-22)

Após o encerramento da Etapa 3, foi publicada a proposta \`LUCIDITY_V2_STAGE4A_BRIDGE_TELEMETRY_INTEGRATION_PROPOSAL_V0.1_DRAFT.md\`, registrada no CHAT-041.

A inspeção documental/código do HEAD identificou:
- Bridge e Telemetry atuais são V1 e não produzem o contrato Event V2;
- Bridge V1 usa \`subjectId/state/axes\` e funções V1;
- Telemetry V1 emite \`HNK-LUCIDITY-EVENT-V1\`;
- o teste L2 atual importa nomes divergentes dos exports presentes no módulo Bridge;
- o painel Day 001 permanece somente em \`LEGACY_UNCLASSIFIED\`, sem consumir Record/Event V2.

**Recomendação:** dividir a Etapa 4 em 4A (Bridge + Telemetry V2 e integração real com Claim Dossier/Human Review Gate) e 4B (APIs, consumidores e UI). Isso permite avançar no repositório sem tornar o aplicativo bloqueador.

A proposta 4A exige aprovação prévia do mapeamento semântico, preservação V1, ausência de auto-canon, integração pelo Event Store e testes de replay/idempotência. Não autoriza APIs, UI, consumidores externos, migração V1, escrita dupla, rollout ou alteração dos schemas V0.3.

**Estado:** proposta 4A publicada; aguarda decisão explícita. 4B e Etapa 5 continuam não autorizadas. F-01 permanece aberto.


## 18. Autorização da Etapa 4A — Bridge + Telemetry V2 (2026-12-22)

O proprietário respondeu AS à proposta da Etapa 4A. A autorização foi formalizada na DEC-2026-12-22-014 e o mapeamento semântico foi aprovado em docs/architecture/LUCIDITY_V2_BRIDGE_SEMANTIC_MAPPING_V0.1.md.

A Etapa 4A cobre módulos aditivos Bridge V2 e Telemetry V2, integração Claim Dossier/Human Evidence Review Gate, persistência pelo LuciditySqliteStore, eventos V2, testes de integração/replay/idempotência/regressão V1, documentação e CI. O mapeamento conserva UNRESOLVED/NOT_ASSESSED/NONE quando a fonte não declara classificação epistêmica; não converte escopo em prova; preserva dossier-fonte por ID/versão/digest; e exige decisão humana TW explícita para autoridade canônica.

**Fora do escopo:** APIs, consumidores externos, UI, migração V1, dual-write, rollout, desativação V1, alteração dos schemas normativos V0.3 e Etapa 5. A Etapa 4B e a Etapa 5 exigem autorização própria. F-01 permanece aberto até integração sistêmica e conformidade dos consumidores serem comprovadas.

**Estado:** implementação Bridge/Telemetry V2 concluída e integrada na main pelo PR #106 (merge commit 8f4002fe0c1cc1913c76ce25a39c895f4f7a160f); CI runs 51054016849 and 51054337628 SUCCESS (21 schema, 24 core, 15 store/recovery, 2 integração V2, TypeScript aprovado). Relatório: ../audits/LUCIDITY_V2_STAGE4A_BRIDGE_TELEMETRY_IMPLEMENTATION_REPORT_2026-12-22.md. A incompatibilidade legada Bridge/Telemetry V1 foi confirmada e preservada como pendência de F-01; suítes V1 são informativas e não bloqueiam o gate V2. A Etapa 4A está integrada na main. 4B e Etapa 5 permanecem não autorizadas.


## 19. Proposta da Etapa 4B — Read API, publicação controlada e consumidores (2026-12-22)

Após a integração da Etapa 4A pelo PR #106, foi revalidada a arquitetura do consumidor Web. `apps/web/next.config.ts` declara `output: 'export'`; o app não depende ainda de Lucidity V2 e o painel Day 001 continua explicitamente em `LEGACY_UNCLASSIFIED`. O Store V2 usa SQLite local e Node >=22.21.0 <23. O workflow Day 001 E2E falhou antes do build porque o `pnpm-lock.yaml` existente contém somente o importador raiz, sem importadores dos 57 projetos do workspace; `pnpm install --frozen-lockfile` reporta `ERR_PNPM_NO_LOCKFILE`. Também foi identificado que o workflow usa `next start` embora o app configure `output: 'export'`.

**Recomendação arquitetural:** dividir 4B em dois gates:
- **4B.1 — Read API + publicação controlada:** contrato de leitura sem escrita, schema de projeção pública, manifesto explícito por ID/campo, exportador offline determinístico e fail-closed, fixtures, testes, documentação e CI.
- **4B.2 — Consumidores + UI estática:** app consome JSON publicado no build; atualização do painel Day 001; build/export/E2E. Depende de 4B.1 e correção do pipeline Web.

O Store SQLite permanece fonte operacional; não será aberto no browser nem copiado integralmente para GitHub. O app estático não receberá API HTTP dinâmica nesta arquitetura. A publicação exige manifesto explícito e independente da autoridade canônica; HNK_APPROVED/REVIEWED não implicam divulgação. Ausência de autorização significa não publicar. Backup, WAL/SHM, payload privado e dados sem base de divulgação ficam fora da projeção.

Proposta: `LUCIDITY_V2_STAGE4B_READ_API_PUBLICATION_AND_CONSUMERS_PROPOSAL_V0.1_DRAFT.md`.
Registro: `../governance/chat-history/CHAT-2026-12-22-043-LUCIDITY-V2-STAGE4B-PROPOSAL.md`.

**Estado histórico atualizado:** 4B.1 foi concluída pelo PR #107, com CI SUCCESS. A proposta original dividiu 4B em dois incrementos; a 4B.2 possui agora proposta específica em `LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`, aguardando AS de implementação. Nenhum código/app/schema/Store foi alterado na preparação documental. F-01 permanece aberto.


## 20. Autorização e implementação da Etapa 4B.1 — Read API e publicação controlada (2026-12-22)

O proprietário respondeu **AS** à autorização específica da Etapa 4B.1. A decisão foi formalizada em `docs/governance/DEC-2026-12-22-015-LUCIDITY-V2-STAGE4B1-AUTHORIZATION.md`.

**Escopo autorizado:** Read API de domínio sem escrita; schema de projeção pública independente de Record/Event V0.3; schema e manifesto de publicação por ID exato e allowlist de campos; exportador offline determinístico e fail-closed; fixtures/testes; documentação e CI isolado.

**Invariantes de publicação:**
- SQLite permanece fonte operacional; o exportador abre backup/cópia consistente em modo read-only.
- O manifesto vazio não publica nada. Cada Record exige digest esperado, campos exatos e decisão humana completa (referência, responsável, data, escopo e justificativa).
- Autoridade canônica e revisão não concedem permissão de divulgação.
- Revogação é explícita, preserva referência decisória e impede exportação; a entrada ativa deve ser removida.
- O exportador valida integridade SQLite, schema Record/Event, histórico integral de Events, digest do Record, origem/commit e schema/digest da projeção.
- A Read API serve apenas projeção validada, com filtros permitidos e paginação determinística; não importa o Store e não expõe escrita.

**Artefatos em implementação:** `lucidity-public-projection-v0.1.schema.json`, `lucidity-publication-manifest-v0.1.schema.json`, manifesto-exemplo vazio, `src/v2-publication.mjs`, declarações TypeScript, testes, README e workflow de validação dedicado dentro do workflow V2.

**Estado final:** ETAPA 4B.1 CONCLUÍDA E INTEGRADA NA MAIN pelo PR #107 (merge commit `6ea02cd9a8e1e2b034ffeff6fccd5c51ba846b23`). CI Lucidity V2 na main SUCCESS — run 51080644725. Foram aprovados 21 testes de schema, 24 de núcleo, 15 de Store/recuperação, 10 de publicação/Read API e typecheck dos dois subpaths. O manifesto de exemplo permanece vazio; nenhum Record real foi publicado. Relatório: `../audits/LUCIDITY_V2_STAGE4B1_PUBLICATION_IMPLEMENTATION_REPORT_2026-12-22.md`.

**Limites preservados:** nenhum arquivo de UI ou consumidor foi alterado; nenhum endpoint HTTP, escrita Store, migração V1, dual-write, rollout, alteração de Record/Event V0.3 ou integração externa foi incluído. A Etapa 4B.2 tem proposta específica publicada e aguarda autorização de implementação; Etapa 5 permanece não autorizada. F-01 permanece aberto.


## 21. Proposta da Etapa 4B.2 — consumidor estático e painel Day 001 (2026-12-22)

Após a conclusão da Etapa 4B.1 pelo PR #107, o proprietário respondeu AS para preparar a proposta documental da Etapa 4B.2. A autorização desta conversa cobre somente a elaboração e o registro da proposta; não autoriza implementação de UI, dependências, workflows, lockfile ou consumidores.

**Evidências revalidadas no HEAD:**
- `apps/web/next.config.ts` mantém `output: 'export'`, `trailingSlash: true` e `basePath` configurável.
- `apps/web/package.json` ainda não declara `@hnk/lucidity-contract`; o pacote também não consta em `transpilePackages`.
- `apps/web/app/day-001/page.tsx` chama o painel com `LEGACY_UNCLASSIFIED`; `LucidityPanel.tsx` identifica explicitamente o legado V1.
- A Read API browser-safe está disponível pelo subpath `@hnk/lucidity-contract/v2-publication`; requer validador de schema fornecido pelo consumidor.
- O `pnpm-lock.yaml` existe, mas contém apenas o importador raiz `.` e não representa os 57 projetos do workspace. O log do run 51080644834 registra `ERR_PNPM_NO_LOCKFILE` na instalação congelada. O workflow de regeneração atual produz artefato diagnóstico e não valida/integra automaticamente o lockfile completo.
- O workflow Day 001 usa `next start`, embora a aplicação seja export estático. A falha atual ocorre antes do build, portanto a incompatibilidade do servidor ainda não foi exercitada no CI.

**Proposta publicada:** `LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_AND_DAY001_UI_PROPOSAL_V0.1_DRAFT.md`; histórico: `../governance/chat-history/CHAT-2026-12-22-045-LUCIDITY-V2-STAGE4B2-PROPOSAL.md`.

A proposta define dois blocos sequenciais:
1. 4B.2-A: gerar/revisar/validar e versionar lockfile completo, provar instalação congelada dos 57 projetos e corrigir o E2E para servir os arquivos exportados estaticamente, preservando `output: 'export'`, `basePath` e `trailingSlash`.
2. 4B.2-B: conectar somente a Read API browser-safe, validar schema V0.1 oficial e digest no build, consumir projeção inicial vazia (zero Records reais), atualizar o painel Day 001 preservando `LEGACY_UNCLASSIFIED`, cobrir estados válidos/vazios/inválidos e executar typecheck/testes/build/export/E2E.

**Limites:** nenhuma publicação real, nenhuma alteração de manifesto para liberar Records, nenhuma escrita, revisão ou decisão de autoridade na UI; nenhum acesso SQLite/Store no browser; sem endpoint HTTP, migração V1, dual-write, rollout, alteração Record/Event V0.3, Store, Bridge/Telemetry, Etapa 5 ou outros projetos.

**Estado:** proposta documental publicada; aguarda AS específico para implementação da Etapa 4B.2. Etapa 5 não autorizada. F-01 permanece aberto até integração e conformidade dos consumidores serem demonstradas.


## 22. Autorização e execução da Etapa 4B.2 (2026-12-22)

O proprietário respondeu **“AUTORIZO TODAS AS RECOMENDAÇÕES”** após a proposta específica da Etapa 4B.2. A aprovação foi aplicada exclusivamente aos blocos 4B.2-A e 4B.2-B sequenciais, conforme a proposta V0.1. DEC-2026-12-22-016 formaliza a autorização; CHAT-046 registra o histórico.

**4B.2-A autorizada:** gerar/revisar/validar/versionar lockfile completo do workspace; comprovar instalação congelada em runner limpo; corrigir workflow Day 001 para build/export estático e servir diretório exportado respeitando `basePath` e `trailingSlash`; validar E2E de base.

**4B.2-B autorizada após gate A:** integrar Read API browser-safe; validar schema oficial Draft 2020-12 e digest; consumir projeção pública válida vazia, manifesto vazio e zero Records reais; integrar Day 001 preservando `LEGACY_UNCLASSIFIED`; estados vazios/válidos/falha segura; testes, typecheck, build/export, E2E, documentação e CI.

**Restrições:** não publicar Records reais; não alterar manifesto para liberá-los; sem escrita/revisão/autoridade pela UI; sem SQLite/Store/Node no browser; sem API HTTP/serviço externo; sem alteração Record/Event V0.3, Store, Bridge/Telemetry; sem migração V1, dual-write, rollout ou desativação V1; sem alterações em outros projetos. Etapa 5 permanece NÃO AUTORIZADA. F-01 permanece aberto até conformidade sistêmica comprovada.

**Estado:** implementação em andamento. A execução começa pelo bloco A; B não começa antes de instalação congelada e E2E estático de base aprovados.


## 23. Bloqueio de export estático e ajuste arquitetural 4B.2 (2026-12-22)

A implementação autorizada demonstrou que `apps/web` não pode ser exportado estaticamente como previsto em 4B.2 V0.1: há 23 Route Handlers em `apps/web/app/api/`, incluindo endpoints privados Node que recebem Request/query e validam autorização Bearer. O build falhou em `/api/correspondences` e `/api/research/artifacts`. O Day 001 existente também inclui prática interativa com Supabase e gravação.

**Não serão removidos nem congelados esses endpoints.** Não será aplicada configuração `force-static` a handlers que dependem de headers/query, nem será desativado typecheck ou criado backend HTTP novo.

**Evidências 4B.2-A:**
- Lockfile pnpm 12.22.0 com boot document pinado e project document com 57 importadores; 765 pacotes e snapshots.
- Instalação congelada validada.
- Servidor estático: 3/3 testes aprovados.
- Next Webpack compilou; TypeScript concluiu após declarações dos módulos JS importados.
- Export estático de `apps/web` falhou pelos Route Handlers privados dinâmicos; browser E2E não executado.

**Ajuste arquitetural aprovado:** se/quando houver necessidade de interface, manter `apps/web` e APIs privadas sem alteração funcional e criar `apps/web-static` como consumidor somente leitura, com Day 001 legado `LEGACY_UNCLASSIFIED` e projeção pública vazia. Direção aprovada pelo proprietário em 2026-12-22; proposta: `LUCIDITY_V2_STAGE4B2_STATIC_CONSUMER_ARCHITECTURE_ADJUSTMENT_V0.1_DRAFT.md`.

**Prioridade atual — DEC-2026-12-22-017:** CODEX-HNK no GitHub é o produto principal e fonte de verdade. A implementação de `apps/web-static` fica **ADIADA**; o aplicativo é consumidor futuro e não bloqueia conteúdo, pesquisa, arquitetura, contratos ou governança do repositório. PR #110 foi integrado em 2026-12-22, merge commit `3bfd641f0f3e30733b4420f1f14ed7665c6b298d`. O merge incorporou o lockfile e o servidor estático de teste, mas não criou `apps/web-static` nem concluiu o E2E. CI pós-merge: instalação e testes do servidor aprovados; build falhou nos Route Handlers privados `/api/research/artifacts` e `/api/correspondences`; Playwright não executou. Nenhum novo trabalho de interface deve ser iniciado enquanto vigorar a prioridade repo-first.

A próxima entrega deve priorizar uma frente substantiva do núcleo CODEX-HNK no próprio repositório. Etapa 5 permanece não autorizada; nenhum Record real publicado; F-01 permanece aberto até integração e conformidade sistêmica comprovadas.
