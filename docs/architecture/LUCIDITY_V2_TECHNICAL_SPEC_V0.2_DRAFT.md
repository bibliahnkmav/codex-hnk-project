# Lucidity V2 — Especificação técnica candidata V0.2

- **Estado:** CANDIDATA — DRAFT NÃO NORMATIVO — SUBMISSÃO AO PROPRIETÁRIO
- **Base:** DEC-2026-12-21-009 e aprovação AS da direção conceitual Record/Event.
- **Escopo:** semântica, dicionário de campos, invariantes, transições, eventos, migração e gates.
- **Schemas candidatos:** `packages/lucidity-contract/lucidity-record-v2.schema.json` e `lucidity-event-v2.schema.json`.
- **Matriz:** `docs/architecture/LUCIDITY_V1_TO_V2_MAPPING_RULES_V0.1_DRAFT.json`.

## 1. Autoridade e status deste documento

Este documento e os schemas associados são candidatos para revisão. A palavra “normativa” descreve a intenção do contrato proposto, não seu status atual. Nada aqui substitui V1, altera runtime ou autoriza migração. A especificação só se torna normativa após aprovação explícita do proprietário e publicação de decisão correspondente.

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
| review | condicional | Obrigatório quando reviewStatus=REVIEWED; exige gate, revisor, data, outcome, sinal humano explícito e justificativa. |
| authorityStatus | obrigatório | NONE, CANDIDATE, HNK_APPROVED, HNK_REJECTED, SUPERSEDED. Não deriva de reviewStatus. |
| authorityDecision | condicional | Exigida para HNK_APPROVED/HNK_REJECTED/SUPERSEDED; decisão explícita, TW, data, outcome e escopo. |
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
7. HNK_REJECTED e SUPERSEDED requerem decisão correspondente; SUPERSEDED também requer audit.supersedes.
8. A decisão canônica não reescreve belief, doubt, proofScope ou epistemicStatus.
9. A ausência de eixo não equivale a valor ABSENT.
10. Registros históricos incompletos não são preenchidos com defaults semânticos; permanecem em envelope/quarentena.

## 5. Dicionário de campos — Event V2

| Campo | Semântica |
|---|---|
| schemaVersion | Constante HNK-LUCIDITY-EVENT-V2. |
| eventId | Identificador único e imutável do evento. |
| eventType | RECORD_CREATED, RECORD_UPDATED, EPISTEMIC_STATUS_CHANGED, REVIEW_RECORDED, AUTHORITY_DECIDED, LIFECYCLE_CHANGED, RECORD_SUPERSEDED ou MIGRATION_RECORDED. |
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

## 7. Matriz de transição candidata

| Dimensão | Transição | Pré-condição | Efeito proibido |
|---|---|---|---|
| Epistêmica | NOT_ASSESSED → qualquer estado avaliado | justificativa e fonte/observação explicitada | não concede autoridade |
| Epistêmica | CANDIDATE/UNDER_TEST → SUPPORTED | avaliação explícita de evidência adequada ao proofScope | não promove canon |
| Epistêmica | qualquer avaliado → CONTESTED | contestação substantiva referenciada | não equivale a rejeição |
| Revisão | NOT_SUBMITTED → PENDING | submissão registrada | não altera epistemologia |
| Revisão | PENDING → REVIEWED | gate concluído, revisor e sinal humano | não aprova canon |
| Revisão | PENDING → NEEDS_MORE_EVIDENCE | resultado documentado | não inventa evidência |
| Autoridade | NONE/CANDIDATE → HNK_APPROVED | decisão explícita TW, escopo e referência | nunca por IA ou migração |
| Autoridade | NONE/CANDIDATE → HNK_REJECTED | decisão explícita autorizada | não apaga registro |
| Autoridade | HNK_APPROVED → SUPERSEDED | nova decisão e referência supersessora | não apaga histórico |
| Ciclo de vida | ACTIVE → ARCHIVED/WITHDRAWN | motivo e ator registrados | não altera verdade/autoridade |

Estas transições são candidatas. A especificação final deve decidir se haverá transições reversas, reabertura de revisão, revogação e correção de decisões, sempre por eventos explícitos.

## 8. Regras de migração V1→V2

A matriz legível por máquina está em `LUCIDITY_V1_TO_V2_MAPPING_RULES_V0.1_DRAFT.json`. Ela é catálogo de regras, não programa executável.

### 8.1 Famílias

- DOCUMENTAL_V1: `id/kind/statement/status/provenance/epistemic/audit`.
- OPERATIONAL_LEGACY_V1: `subjectId/subjectType/state/axes/*Refs` e metadados de bridge.

As famílias não são equivalentes. Não converter uma para outra por formato superficial.

### 8.2 Envelope de preservação

Cada tentativa deve guardar, fora do Record migrado:
- payload V1 original sem alteração;
- SHA-256 do payload canônico;
- família e versão de origem;
- versão do conjunto de regras;
- data/ator da migração;
- resultado MIGRATED, MIGRATED_WITH_LOSS, QUARANTINED ou NOT_MIGRATABLE;
- perdas, ambiguidades, erros e referências à revisão humana.

### 8.3 Política de falha

Qualquer campo obrigatório ausente, enum sem mapeamento aprovado, proveniência incompleta, identidade ambígua ou conflito de semântica leva a QUARANTINED/NOT_MIGRATABLE. O sistema não cria autoria, datas, provas, decisões ou eventos ausentes. Uma fotografia de estado não reconstrói histórico de eventos.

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

## 11. Questões ainda abertas para aprovação

1. Aprovar os enums candidatos exatamente como propostos ou solicitar ajustes?
2. Confirmar que `subject` é opcional no Record, mas obrigatório quando conhecido?
3. Confirmar a semântica ternária dos eixos e exigir `basis` para cada eixo atribuído?
4. Confirmar se HNK_REJECTED e SUPERSEDED também exigem decisão TW, como proposto?
5. Definir transições reversas/reabertura e política de revogação de autoridade.
6. Definir política de unicidade/namespace de recordId e eventId.
7. Aprovar o formato do changeSet e a estratégia de replay (diff vs snapshot).
8. Aprovar o envelope externo de migração e o formato exato de digest/canonicalização.
9. Autorizar, em etapa posterior separada, implementação e validação de runtime.

## 12. Fora do escopo

Nenhuma alteração de runtime, tipos, Bridge, Telemetry, UI, APIs, dados reais, schema V1 ou repositório bíblico. Nenhum teste/build/CI executado nesta etapa. F-01 permanece aberto até implementação e conformidade comprovada.

**Conclusão:** especificação candidata e schemas candidatos publicados para revisão. Não são contrato normativo vigente até aprovação expressa.
