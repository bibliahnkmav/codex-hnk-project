# Lucidity V2 — Mapeamento semântico Bridge V2 V0.1

- Data: 2026-12-22
- Estado: APROVADO PARA IMPLEMENTAÇÃO — DEC-2026-12-22-014
- Escopo: Claim Dossier V1 e Human Evidence Review Gate V1 → Record/Event V2 V0.3.

## 1. Regra de interpretação

O Bridge representa uma declaração e seu histórico documental; não certifica a verdade da declaração. Claim Dossier organiza relevância, lacunas e conflitos e não estabelece verdade, causalidade, prova metafísica ou cânon. Human Evidence Review Gate classifica a revisão humana, mas não decide verdade nem promove cânon.

Quando a origem não declara uma propriedade epistemológica, o adaptador não a infere. O objeto-fonte permanece íntegro e recuperável por referência, versão e digest.

## 2. Claim Dossier → Record V2

| Origem | Destino | Regra |
|---|---|---|
| claim_id | subject.subjectId | Cópia literal; nunca usar como recordId. |
| Tipo de sujeito | subject.subjectType = claim | Identidade de domínio, não tipo epistemológico. |
| recordId | ID novo | Gerado pelo Registry V2, independente de claim_id. |
| statement | statement | Cópia literal, sem reescrita. |
| Dossier | references.sources e provenance.sourceRefs | refType CLAIM_DOSSIER; ID claim_id; digest dossier_digest; versão dossier_version. |
| synthesis_binding | references.sources e provenance.sourceRefs | refType SOURCE; ID synthesis_key; digest synthesis_digest. |
| evidence_links[] | references.evidence e epistemic.evidenceRefs | Uma referência por link; ID link_id; digest metric_signature_digest. Relação, rationale e demais detalhes permanecem no dossier original. |
| authored_by | provenance.author | Cópia literal. |
| origem | provenance.origin = HNK_CLAIM_DOSSIER_V1 | Identifica o contrato-fonte. |
| adaptador | provenance.enteredBy = HNK_LUCIDITY_BRIDGE_V2 | Identifica a entrada. |
| created_at | provenance.recordedAt e audit.createdAt | Exigir date-time válido; não substituir pelo horário atual. |
| dossier | kind = UNRESOLVED | O vocabulário V0.3 não contém CLAIM; não inferir DATA, HYPOTHESIS ou EVIDENCE. |
| dossier | epistemicStatus = NOT_ASSESSED | O dossier não é avaliação epistêmica final. |
| dossier | proofScope = NONE | Não converter scope em modalidade de prova. |
| eixos | não atribuídos | Ausência de informação não equivale a ABSENT. |
| scope, gaps, conflicts, notes e detalhes dos links | referência ao dossier-fonte | V0.3 não possui campos equivalentes sem perda; recuperar pelo ID/versão/digest. |

belief e doubt, obrigatórios no schema, recebem apenas declarações de “não avaliado pelo adaptador”, sem atribuir crença ou dúvida à pessoa autora. Estado inicial: lifecycleStatus ACTIVE, authorityStatus NONE, audit.createdFrom ADAPTER. reviewStatus é NOT_SUBMITTED sem gate ou PENDING com gate pendente.

## 3. Human Evidence Review Gate → Record V2

| Origem | Destino | Regra |
|---|---|---|
| gate_digest | review.gateRef e references.reviews[].digest | Vincula a revisão ao gate exato. |
| gate_id e gate_version | references.reviews[].refId/refVersion | Preservar tipo e versão. |
| reviewer | review.reviewer | Cópia literal. |
| reviewed_at | review.reviewedAt | Exigir date-time válido. |
| outcome | review.outcome | Preservar os quatro valores V1, todos aceitos no V0.3. |
| explicit_human_signal | review.explicitHumanSignal | Cópia literal. |
| rationale | review.rationale | Cópia literal. |
| unresolved_questions | review.unresolvedQuestions | Cópia literal. |
| gate pendente | reviewStatus PENDING | Não criar objeto review. |
| gate revisado | reviewStatus REVIEWED | Revisão concluída não significa aprovação canônica. |

Os quatro outcomes ACCEPT_AS_DESCRIPTIVE_SUMMARY, KEEP_AS_HYPOTHESIS, REQUEST_MORE_EVIDENCE e REJECT_AS_UNSUPPORTED_AT_SCOPE permanecem distintos. Solicitar mais evidências é uma revisão concluída com outcome próprio.

## 4. Decisão canônica explícita → autoridade V2

A operação é separada da revisão e só aceita explicitHumanDecision=true, decidedBy=TW, decisionId, decidedAt válido e canonRef não vazio. Não há fallback de ator, data ou referência.

| Entrada | Destino |
|---|---|
| outcome APPROVE | authorityStatus HNK_APPROVED; authorityDecision.outcome APPROVED |
| outcome REJECT | authorityStatus HNK_REJECTED; authorityDecision.outcome REJECTED |
| decisionId | authorityDecision.decisionRef |
| decidedBy TW | authorityDecision.decidedBy TW; Event actor HUMAN |
| scope | authorityDecision.scope | Cópia literal; campo obrigatório no contrato V0.3. |
| decidedAt | authorityDecision.decidedAt |
| canonRef | authorityDecision.canonRef e references.canon |

A decisão exige Record já revisado. Gate, evidência ou review não geram autoridade. Entrada parcial, não-TW ou inválida é rejeitada sem escrita no Store.

## 5. Events e persistência

- Criação: RECORD_CREATED, sequência 1, versão anterior null, posterior 1, ator SERVICE do adaptador.
- Revisão: REVIEW_RECORDED, ator HUMAN identificado pelo reviewer.
- Autoridade: AUTHORITY_DECIDED, ator HUMAN TW.
- IDs Record/Event namespaced e gerados pelo módulo V2/Registry; subjectId nunca é reaproveitado.
- Versão, sequência e digest são lidos do Store; changeSet e digests são verificados pelo Store.
- Escritas usam createRecord/appendEvent, expectedVersion, expectedDigest e idempotencyKey. Replay é delegado ao Store.

## 6. Limites

O Record V2 não replica todos os campos internos do dossier. A referência com ID, versão e digest mantém a ligação verificável ao objeto original; o adaptador não altera nem regrava o dossier. Não converte scope em proofScope, não infere crença, dúvida, eixos ou verdade, e não promove cânon. Schemas V0.3 e contratos V1 permanecem intactos.
