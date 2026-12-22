# Lucidity V2 — Especificação técnica candidata V0.3

- **Estado:** APROVADA NORMATIVAMENTE — LUCIDITY V2 V0.3 — 2026-12-22 (DEC-2026-12-22-011)
- **Base:** DEC-2026-12-21-009 e aprovação AS da direção conceitual Record/Event.
- **Escopo:** semântica, dicionário de campos, invariantes, transições, eventos, migração e gates.
- **Schemas candidatos:** `packages/lucidity-contract/lucidity-record-v2.schema.v0.3-draft.json` e `lucidity-event-v2.schema.v0.3-draft.json`.
- **Matriz:** `docs/architecture/LUCIDITY_V1_TO_V2_MAPPING_RULES_V0.2_DRAFT.json`.

## 1. Autoridade e status deste documento

Este documento e os schemas Record/Event V0.3 foram aprovados normativamente pelo proprietário em 2026-12-22, conforme DEC-2026-12-22-011. A aprovação fixa o contrato documental e suas invariantes semânticas no escopo descrito. Não substitui V1, não altera runtime, não autoriza implementação, migração de dados ou rollout. O catálogo operacional de regras V1→V2 continua DRAFT NÃO NORMATIVO e não é migrador executável.

## 2. Objetivos

1. Uma identidade de registro independente da identidade do sujeito.
2. Um contrato persistente de Record e um contrato imutável de Event.
3. Dimensões epistemológica, de revisão, autoridade e ciclo de vida não colapsadas em um único estado.
4. Proveniência e referências explícitas, sem inferência.
5. Compatibilidade e migração versionadas, reversíveis no roteamento e auditáveis.
6. Equivalência verificável entre JSON Schema, runtime, tipos e consumidores.

## 3. Dicionário de campos — Record V2

| Campo | Obrigatoriedade | Semântica e restrições |
|---|---|---|
| schemaVersion | obrigatório | Constante `HNK-LUCIDITY-RECORD-V2`. |
| recordId | obrigatório | Identificador único do registro, não do sujeito. Imutável após criação. |
| subject | opcional | Referente do domínio; `subjectId` e `subjectType` obrigatórios quando o objeto tem sujeito identificável. |
| kind | obrigatório | Natureza do registro; não expressa estado epistêmico nem tipo do sujeito. |
| statement | obrigatório | Conteúdo descritivo preservado sem reescrita automática. |
| epistemic | obrigatório | Declaração epistêmica explícita. |
| epistemic.epistemicStatus | obrigatório | NOT_ASSESSED, OBSERVED, REPORTED, CANDIDATE, UNDER_TEST, SUPPORTED, CONTESTED, UNRESOLVED. |
| epistemic.belief / doubt | obrigatórios | Declarações textuais; não são probabilidades ou scores. |
| epistemic.proofScope | obrigatório | Escopo/tipo de suporte declarado; não é nível de certeza. |
| epistemic.axes | opcional | BELIEVE/DOUBT/PROVE; cada eixo registra PRESENT/ABSENT/UNASSESSED e basis. Ausência significa não atribuído, não ausência do fenômeno. |
| epistemic.evidenceRefs | opcional | Referências tipadas a evidências; não provam automaticamente a proposição. |
| provenance | obrigatório | origin, author, enteredBy e recordedAt obrigatórios. Não preencher por palpite. |
| provenance.migration | opcional | Envelope resumido de origem de migração; o payload original completo e digest permanecem no repositório de migração. |
| references | obrigatório | Coleções distintas de sources, practices, evidence, interpretations, contestations, reviews e canon. |
| reviewStatus | obrigatório | NOT_SUBMITTED, PENDING, REVIEWED, NEEDS_MORE_EVIDENCE, REJECTED_AT_SCOPE. |
| review | condicional | Obrigatório quando reviewStatus=REVIEWED ou REJECTED_AT_SCOPE; exige gate, revisor, data, outcome, sinal humano explícito e justificativa. |
| authorityStatus | obrigatório | NONE, CANDIDATE, HNK_APPROVED, HNK_REJECTED, SUPERSEDED, REVOKED. Não deriva de reviewStatus. |
| authorityDecision | condicional | Exigida para HNK_APPROVED/HNK_REJECTED/SUPERSEDED/REVOKED; decisão explícita de TW, data, outcome e escopo. |
| lifecycleStatus | obrigatório | ACTIVE, ARCHIVED, WITHDRAWN; não representa verdade ou aprovação. |
| audit | obrigatório | createdAt, version; updatedAt e supersedes quando aplicáveis. |

### 3.1 Semântica dos enums

Os enums acima são proposta candidata. Em especial, OBSERVED e REPORTED descrevem a forma de registro, não a verdade da interpretação. SUPPORTED exige evidência adequada ao escopo declarado; não equivale a prova absoluta. CONTESTED exige contestação substantiva registrada. NOT_ASSESSED é diferente de UNRESOLVED: o primeiro indica ausência de avaliação; o segundo, questão examinada mas não resolvida.

### 3.2 Referências

Uma referência possui `refType` e `refId` obrigatórios, com `version` e `digest` opcionais. Referências não são intercambiáveis entre categorias. Um identificador sem resolução permanece referência declarada, não evidência validada. A validação de existência é responsabilidade do integrador/registry, além do schema estrutural.

## 4. Invariantes Record

1. `recordId` não pode ser substituído por `subjectId`.
2. `kind`, `epistemicStatus`, `reviewStatus`, `authorityStatus` e `lifecycleStatus` têm domínios semânticos separados.
3. A presença de evidenceRefs não autoriza elevar epistemicStatus para SUPPORTED automaticamente.
4. REVIEWED não implica HNK_APPROVED.
5. Uma referência CANON não é uma decisão de autoridade.
6. HNK_APPROVED requer authorityDecision.outcome=APPROVED e decidedBy=TW.
7. HNK_REJECTED, SUPERSEDED e REVOKED requerem decisão explícita de TW com outcome correspondente; SUPERSEDED também requer audit.supersedes e sucessor; REVOKED requer referência à decisão revogada.
8. A decisão canônica não reescreve belief, doubt, proofScope ou epistemicStatus.
9. A ausência de eixo não equivale a valor ABSENT.
10. Registros históricos incompletos não são preenchidos com defaults semânticos; permanecem em envelope/quarentena.

## 5. Dicionário de campos — Event V2

| Campo | Semântica |
|---|---|
| schemaVersion | Constante HNK-LUCIDITY-EVENT-V2. |
| eventId | Identificador único e imutável do evento. |
| eventType | RECORD_CREATED, RECORD_UPDATED, EPISTEMIC_STATUS_CHANGED, REVIEW_RECORDED, REVIEW_REOPENED, AUTHORITY_DECIDED, AUTHORITY_REVOKED, LIFECYCLE_CHANGED, RECORD_SUPERSEDED ou MIGRATION_RECORDED. |
| recordId | Registro afetado. |
| subject | Contexto opcional de roteamento, não fonte de identidade do registro. |
| actor | actorId e actorType HUMAN/SYSTEM/SERVICE; ator de sistema não pode se passar por humano. |
| occurredAt | Instante de ocorrência com timezone. |
| causationId / correlationId | Encadeamento causal e correlação, quando disponíveis. |
| reason | Justificativa obrigatória e legível. |
| beforeVersion / afterVersion | Versões do Record; criação usa null→1. |
| changeSet | Uma ou mais operações ADD/REPLACE/REMOVE com caminho e valores before/after quando aplicáveis. |
| references | Referências tipadas relevantes ao evento. |

## 6. Invariantes Event e transições

- Eventos são append-only; correções são novos eventos, nunca edição silenciosa.
- RECORD_CREATED: beforeVersion=null e afterVersion=1.
- RECORD_UPDATED: beforeVersion é versão existente e afterVersion=beforeVersion+1.
- Todo evento não inicial deve referenciar versão anterior existente e versão posterior imediatamente seguinte.
- AUTHORITY_DECIDED exige ator humano; além disso, a validação de domínio exige identidade TW autorizada e decisão correspondente no Record. Schema sozinho não autentica identidade.
- REVIEW_RECORDED exige referência a gate e sinal humano verificável no Record.
- EPISTEMIC_STATUS_CHANGED não pode, por si, alterar authorityStatus.
- LIFECYCLE_CHANGED não pode alterar epistemicStatus ou authorityStatus.
- MIGRATION_RECORDED não cria evidência, revisão ou decisão; documenta transformação e seu resultado.
- Replay só é válido com sequência completa, ordenada, sem lacunas e com hash/versões consistentes.

O schema valida forma e invariantes locais. Regras dependentes de estado anterior, autorização, resolução de referências e continuidade são validações de domínio/runtime e exigem testes.

## 7. Matriz de transição candidata V0.3

| Dimensão | Transição | Pré-condição | Efeito proibido |
|---|---|---|---|
| Epistêmica | NOT_ASSESSED → estado avaliado | justificativa e fonte/observação explícita | não concede autoridade |
| Epistêmica | CANDIDATE/UNDER_TEST → SUPPORTED | avaliação explícita de evidência adequada ao proofScope | não promove canon |
| Epistêmica | estado avaliado → CONTESTED | contestação substantiva referenciada | não equivale a rejeição |
| Revisão | NOT_SUBMITTED → PENDING | submissão registrada | não altera epistemologia |
| Revisão | PENDING → REVIEWED | gate concluído, revisor, sinal humano e resultado | não aprova canon |
| Revisão | PENDING → NEEDS_MORE_EVIDENCE | resultado e lacunas documentados | não inventa evidência |
| Revisão | REVIEWED/REJECTED_AT_SCOPE → PENDING | novo evento REVIEW_REOPENED, justificativa, ator humano e vínculo à revisão anterior | não apaga revisão anterior |
| Autoridade | NONE/CANDIDATE → HNK_APPROVED | decisão TW, escopo e canonRef obrigatório | nunca por IA ou migração |
| Autoridade | NONE/CANDIDATE → HNK_REJECTED | decisão TW explícita e escopo | não apaga registro |
| Autoridade | HNK_APPROVED → SUPERSEDED | decisão TW e referência ao sucessor | não apaga histórico |
| Autoridade | estado decidido → REVOKED | decisão TW explícita, supersedesDecisionRef e motivo | não equivale a supersessão; não apaga decisão anterior |
| Ciclo de vida | ACTIVE → ARCHIVED/WITHDRAWN | motivo e ator registrados | não altera verdade/autoridade |

Não há reversão por mutação retroativa. Reabertura, correção ou revogação são novos eventos. Uma transição não listada deve ser recusada pelo domínio até decisão normativa. O schema verifica condições locais; o runtime deverá validar o estado anterior, a sequência e a autoridade.

## 8. Regras de migração V1→V2

A matriz legível por máquina V0.2 está em `LUCIDITY_V1_TO_V2_MAPPING_RULES_V0.2_DRAFT.json`. É catálogo documental, não programa executável.

### 8.1 Famílias independentes

- DOCUMENTAL_V1: `id/kind/statement/status/provenance/epistemic/audit`.
- OPERATIONAL_LEGACY_V1: `subjectId/subjectType/state/axes/*Refs` e metadados de bridge.

Não converter uma família na outra por semelhança superficial. O modelo operacional legado não contém necessariamente identidade de Record, proveniência documental ou histórico suficiente.

### 8.2 Envelope externo obrigatório

O envelope de migração é um artefato independente do Record, imutável e ligado ao registro de destino quando houver. Deve conter:
- sourceFamily e sourceSchemaVersion;
- sourceRef e sourceCommit quando disponíveis;
- payload original preservado byte a byte quando os bytes de origem existirem;
- sourceByteDigest SHA-256 quando calculável;
- sourceCanonicalDigest SHA-256 da representação JSON canonicalizada conforme RFC 8785;
- canonicalization e digestAlgorithm declarados;
- ruleSetVersion;
- migratedAt e migratedBy, sem valores inferidos;
- outcome: MIGRATED, MIGRATED_WITH_LOSS, QUARANTINED ou NOT_MIGRATABLE;
- losses, ambiguities, errors e humanReviewRef;
- targetRecordId apenas quando Record V2 válido tiver sido criado.

O digest `sourceDigest` no campo resumido do Record representa o digest da representação canonicalizada (RFC 8785), não o digest dos bytes originais. Se os bytes originais não estiverem disponíveis, sourceByteDigest deve ser omitido e a limitação declarada. Não alegar preservação byte a byte a partir de objeto desserializado.

### 8.3 Política de falha

Campo obrigatório ausente, enum sem mapeamento aprovado, proveniência incompleta, identidade ambígua, colisão de ID, referência não resolvida ou conflito semântico levam a QUARANTINED/NOT_MIGRATABLE. Não criar autoria, datas, provas, decisões, sujeito, eixos ou eventos ausentes. Uma fotografia de estado não reconstrói histórico de eventos.

### 8.4 IDs e namespace

Record e Event recebem IDs imutáveis, únicos no domínio de persistência e namespaced pelo projeto/ambiente. Forma recomendada para novos IDs: `hnk:<domain>:record:<opaque-id>` e `hnk:<domain>:event:<opaque-id>`. O componente opaco pode usar UUID/ULID ou gerador equivalente com garantia de colisão adequada. A unicidade global é assegurada por registry/índice transacional, não por JSON Schema. IDs legados não são presumidos globalmente únicos; colisões vão para quarentena.

## 9. Compatibilidade e rollout

1. Congelar alterações incompatíveis na V1 enquanto o inventário de consumidores é finalizado.
2. Criar leitores separados para V1 documental e operacional legado.
3. Implementar Record/Event V2 em paralelo, sem escrita dupla por padrão.
4. Migrar fixtures de teste primeiro; depois dados não canônicos em lotes controlados.
5. Habilitar Bridge V2 somente com testes end-to-end e revisão humana.
6. Habilitar consumidores V2 com telemetria de versão.
7. Desativar escrita V1 apenas após inventário, métricas, plano de rollback e aprovação.
8. Preservar leitura e auditoria de V1 indefinidamente, salvo decisão posterior explícita.

## 10. Testes e gates obrigatórios

- JSON Schema Draft 2020-12 validado por validator compatível, incluindo format assertion e condicionais.
- Fixtures positivas e negativas para cada enum, campo condicional, nulabilidade e additionalProperties=false.
- Teste diferencial schema↔runtime em corpus comum.
- Tipos TypeScript/JS alinhados com schemas sem `| string` que enfraqueça enums.
- Testes de transição, autorização, replay, idempotência e continuidade de versões.
- Testes de migração para ambas famílias, casos ambíguos, perda, quarentena e round-trip.
- Testes Bridge/Telemetry/UI/API e consumidores enumerados.
- CI bloqueia divergência e regressões de invariantes.
- Relatório registra comando, ambiente, commit, resultado e artefatos. Não declarar testes sem execução.

## 11. Decisões semânticas recomendadas na V0.3 — submissão ao proprietário

A V0.3 consolida as recomendações da revisão técnica, sem convertê-las em contrato vigente:

1. **Enums:** manter os vocabulários V0.2. OBSERVED/REPORTED descrevem modalidade do registro; SUPPORTED é relativo ao proofScope; NOT_ASSESSED difere de UNRESOLVED; REJECTED_AT_SCOPE é decisão de revisão, não autoridade.
2. **Sujeito:** subject é opcional. Se declarado, subjectId e subjectType são obrigatórios em conjunto. Não inferir sujeito de recordId nem criar sentinela. A regra “sujeito conhecido não pode ser omitido” é de domínio e deve ser testada.
3. **Eixos:** BELIEVE/DOUBT/PROVE usam PRESENT/ABSENT/UNASSESSED e basis obrigatório. Chave ausente significa não atribuído, não ABSENT. Não são score ou probabilidade.
4. **Autoridade:** HNK_APPROVED, HNK_REJECTED, SUPERSEDED e REVOKED exigem decisão explícita de TW com outcome correspondente. HNK_APPROVED exige canonRef. SUPERSEDED exige authorityDecision.supersededBy com referência ao registro sucessor, além da trilha de supersessão em audit. REVOKED é estado distinto e exige supersedesDecisionRef apontando à decisão revogada. Revogação não é supersessão.
5. **Revisão:** REVIEWED e REJECTED_AT_SCOPE exigem objeto review completo. REJECTED_AT_SCOPE exige outcome homônimo. Reabertura gera REVIEW_REOPENED, nova revisão e vínculo à revisão anterior; o histórico não é apagado.
6. **IDs:** Record/Event usam identificadores imutáveis namespaced por domínio/projeto/ambiente. Unicidade é garantida por registry transacional; formato não é validado globalmente pelo schema.
7. **Eventos e replay:** eventos append-only; changeSet usa JSON Pointer RFC 6901. ADD exige after e proíbe before; REMOVE exige before e proíbe after; REPLACE exige ambos. Ausência de propriedade é diferente de valor null. Ordem das operações segue ordem do array e caminhos duplicados são proibidos pelo runtime. Eventos carregam sequência por Record, digest SHA-256 do estado anterior/posterior e versão do Record. Criação usa sequência 1 e beforeDigest null. Replay exige sequência contínua, digest encadeado e idempotência por eventId.
8. **Snapshots/checkpoints:** changeSet determinístico é fonte auditável da alteração; snapshots/checkpoints são auxiliares de recuperação e devem registrar versão e digest. Snapshot não substitui log nem autoriza reconstruir eventos ausentes.
9. **Migração:** envelope externo preserva payload original, separa digest dos bytes originais do digest da representação JSON canônica RFC 8785, declara SHA-256, família, versão, regra, ator, data, outcome, perdas e ambiguidades. Se bytes originais não existem, declarar a limitação.
10. **Implementação:** permanece gate separado. Aprovação desta versão documental não autoriza runtime, Bridge, Telemetry, tipos, APIs, UI, migração ou alteração de V1.

### 11.1 Limites do schema e responsabilidades do domínio

JSON Schema valida forma, tipos, enums e condicionais locais. Não prova identidade TW, autorização, unicidade global, ausência de omissão de sujeito conhecido, existência de referências, sequência contínua, ausência de eventos duplicados, ordenação canônica do changeSet ou correspondência de digest com estado real. Essas condições exigem runtime/serviço, registry e testes.

### 11.2 Questões ainda não decididas

- Estratégia concreta de geração dos IDs opacos (UUID, ULID ou equivalente).
- Implementação do registry transacional e retenção de eventos/checkpoints.
- Canonicalização RFC 8785 e biblioteca aprovada para uso no runtime.
- Identidade e autenticação TW no serviço de autoridade.
- Política operacional de retenção/armazenamento do payload original e dos envelopes.
- Versão e processo de compatibilidade dos consumidores durante rollout.

Essas escolhas não bloqueiam a semântica documental proposta, mas devem ser fechadas antes da implementação.

## 12. Fora do escopo

Nenhuma alteração de runtime, tipos, Bridge, Telemetry, UI, APIs, dados reais, schema V1 ou repositório bíblico. Nenhum teste/build/CI ou validator formal Draft 2020-12 executado nesta etapa. F-01 permanece aberto até implementação e conformidade comprovada.

**Conclusão V0.3:** especificação e schemas Record/Event aprovados normativamente conforme DEC-2026-12-22-011, restritos ao contrato documental. Não substituem V1 nem autorizam implementação, migração ou rollout. O catálogo de mapeamento V1→V2 permanece não normativo. F-01 continua aberto até conformidade comprovada entre contrato, runtime e consumidores.
