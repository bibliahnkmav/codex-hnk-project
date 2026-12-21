# Lucidity V2 — Proposta conceitual, contrato e matriz V1→V2 V0.1 (DRAFT)

- **Data:** 2026-12-21
- **Estado:** PROPOSTA TÉCNICA — NÃO NORMATIVA — SUBMISSÃO AO PROPRIETÁRIO
- **Base decisória:** DEC-2026-12-21-009
- **Baseline:** HEAD `72b634cb12e4a8a76a1f8aae15c325b998541278` (inventário Fase A)
- **Escopo:** especificação conceitual, correspondência e gates; nenhuma implementação ou migração.

## 1. Decisão arquitetural proposta

Adotar dois contratos versionados e relacionados, mas distintos:

1. **Lucidity Record V2:** representação persistente de uma afirmação/objeto analisado, com identidade própria, sujeito opcional/identificado, conteúdo, classificação epistemológica, proveniência, referências e dimensões independentes de revisão, autoridade e ciclo de vida.
2. **Lucidity Event V2:** evento imutável que registra uma transição ou ação sobre um registro, com identidade do evento, ator, tempo, causalidade, motivo, versão anterior e posterior ou patch auditável.

Os contratos de integração (Bridge/API/consumidores) devem declarar explicitamente quais versões de Record e Event aceitam/produzem. Um evento não substitui o registro; telemetria não deve inferir conteúdo ou autoridade.

**Justificativa:** o pacote contratual V1 valida `id/kind/statement/status/provenance/epistemic/audit`, enquanto Bridge/Telemetry continuam acessando `subjectId/state/axes/*Refs`. Separar Record e Event evita usar o mesmo objeto como documento, estado mutável e envelope de transição.

## 2. Modelo conceitual proposto

### 2.1 Identidade e sujeito

- `recordId`: identidade estável e única do registro Lucidity.
- `subject`: objeto do mundo/domínio ao qual a afirmação se refere, com `subjectId` e `subjectType` tipados.
- A identidade do registro não é a identidade do sujeito. Um mesmo sujeito pode ter vários registros (testemunho, hipótese, evidência, contestação, interpretação); um registro não deve mudar de sujeito sem novo registro ou operação explicitamente governada.

**Proposta:** separar `recordId` de `subject`; não reaproveitar `id` ou `subjectId` como sinônimos.

### 2.2 Conteúdo e classificação

- `kind`: natureza documental/funcional do registro (p.ex. DATA, SOURCE, TESTIMONY, HYPOTHESIS, EXPERIMENT, EVIDENCE, CONTRADICTION, CANON_CANDIDATE, CANON, REJECTED, UNRESOLVED).
- `statement`: enunciado ou descrição do conteúdo registrado.
- `axes`: BELIEVE, DOUBT e PROVE, quando deliberadamente atribuídos, com justificativa/proveniência. Não são pontuações de verdade nem campos obrigatórios por padrão.

**Proposta:** manter `kind` como classificação do registro e `subjectType` como classificação do objeto referido. Não fundir os conceitos. Preservar BELIEVE/DOUBT/PROVE como dimensões analíticas opcionais, sem inferência automática.

### 2.3 Dimensões de estado independentes

Não manter um único `status/state` polissêmico. Separar:

- `epistemicStatus`: situação epistêmica da afirmação (proposta inicial de vocabulário: OBSERVED, REPORTED, CANDIDATE, UNDER_TEST, SUPPORTED, CONTESTED, UNRESOLVED; requer revisão semântica antes do fechamento).
- `reviewStatus`: NOT_SUBMITTED, PENDING, REVIEWED, NEEDS_MORE_EVIDENCE, REJECTED_AT_SCOPE (proposta; distinguir resultado da revisão e estado do objeto).
- `authorityStatus`: NONE, CANDIDATE, HNK_APPROVED, HNK_REJECTED, SUPERSEDED (proposta; somente decisão explícita da autoridade competente altera este eixo).
- `lifecycleStatus`: ACTIVE, ARCHIVED, WITHDRAWN (proposta operacional; não representa verdade nem autoridade).

Os vocabulários acima são **rascunhos**, não enums aprovados. A especificação final deve definir transições, atores autorizados, pré-condições e relação com decisões existentes.

### 2.4 Epistemologia

Preservar as distinções já presentes na V1:
- crença/posição declarada não equivale a prova;
- escopo de suporte não excede o tipo de evidência;
- testemunho e experiência pessoal não se convertem automaticamente em evidência corroborada;
- fonte não implica verdade automática;
- revisão não implica aprovação canônica;
- aprovação canônica não reescreve retroativamente o estatuto epistêmico.

Proposta de objeto `epistemic`: `belief`, `doubt`, `proofScope`, `evidenceRefs`, `alternativeHypotheses`, `wouldChangeConclusion`, preservando os conceitos V1 até revisão de semântica. `proofScope` não deve ser chamado de grau de certeza.

### 2.5 Proveniência, referências e auditoria

- `provenance`: origem, autor/autoria declarada, agente de registro, data de registro, fontes de origem.
- Referências tipadas devem distinguir SOURCE, PRACTICE, EVIDENCE, INTERPRETATION, CONTESTATION, REVIEW e CANON; referência deve carregar identificador e, quando disponível, digest/versão.
- `audit`: criação, atualização, versão do registro e relação explícita de supersessão.
- Ausência de proveniência obrigatória não pode ser preenchida com autor/origem presumidos. O registro deverá permanecer inválido para usos que exijam proveniência, ou entrar em envelope de legado/quarentena.

### 2.6 Revisão e autoridade

- `review` registra processo, gate, revisor, sinal humano explícito, resultado, justificativa e questões em aberto.
- `authorityDecision` registra decisão, referência, autoridade/ator, data, escopo, resultado e versão canônica aplicável.
- O sistema não fabrica sinal humano, identidade de autoridade ou decisão. Os controles V1 que reservam aprovação a TW devem ser preservados até decisão constitucional explícita em contrário.

## 3. Esboço estrutural — não é ainda JSON Schema

Record V2 (conceitual):

```json
{
  "schemaVersion": "HNK-LUCIDITY-RECORD-V2",
  "recordId": "string",
  "subject": { "subjectId": "string", "subjectType": "string" },
  "kind": "enum-proposto",
  "statement": "string",
  "epistemic": {
    "epistemicStatus": "enum-proposto",
    "belief": "string",
    "doubt": "string",
    "proofScope": "enum-proposto",
    "axes": {},
    "evidenceRefs": [],
    "alternativeHypotheses": []
  },
  "provenance": {},
  "references": {
    "sources": [], "practices": [], "interpretations": [],
    "contestations": [], "reviews": [], "canon": []
  },
  "review": {},
  "authorityDecision": {},
  "lifecycleStatus": "enum-proposto",
  "audit": {}
}
```

Este exemplo é ilustrativo. Campos, obrigatoriedade, nulabilidade, enums, formato das referências e política de extensões permanecem sujeitos a decisão. Não deve ser usado como fixture de implementação.

Event V2 (conceitual): `schemaVersion`, `eventId`, `eventType`, `recordId`, `subject` (se necessário para roteamento), `actor`, `occurredAt`, `causationId`, `correlationId`, `reason`, `beforeVersion`, `afterVersion`, `changeSet` ou snapshots, e referências relevantes. Definir se o evento armazena snapshots completos ou diffs antes de implementar replay.

## 4. Matriz preliminar de correspondência V1→V2

| Origem V1 | Significado observado | Destino proposto | Regra preliminar | Risco/decisão |
|---|---|---|---|---|
| Documental: `id` | identidade do registro | `recordId` | cópia literal se único e válido | colisões exigem namespace; não substituir por subjectId |
| Operacional: `subjectId` | identidade do sujeito | `subject.subjectId` | preservar literal | não é recordId |
| Operacional: `subjectType` | tipo do sujeito | `subject.subjectType` | preservar literal; mapear vocabulário depois | enum/desconhecidos a inventariar |
| Documental: `kind` | tipo do registro | `kind` | preservar valor V1 se semanticamente válido | não mapear automaticamente para subjectType |
| Documental: `statement` | enunciado | `statement` | preservar texto exato | sem reescrita semântica |
| Documental: `status` | enum V1 misturando situação epistêmica/autoridade | `epistemicStatus` e/ou `authorityStatus` | sem split automático sem regra por valor e evidência | decisão campo a campo obrigatória |
| Operacional: `state` | ciclo/estado legado, incluindo SOURCE_BACKED, EVIDENCE_ATTACHED, REVIEWED e CANON_* | múltiplas dimensões V2 | mapear apenas por estado e evidências associadas | não equivale ao status documental |
| Operacional: `axes` | BELIEVE/DOUBT/PROVE | `epistemic.axes` | preservar valores e contexto | estrutura e semântica precisam de inventário |
| Documental: `epistemic.belief/doubt/proofScope` | posição, dúvida e escopo declarado | `epistemic.*` | preservar | não converter em score |
| Documental: `provenance` | origem/autoria/registro | `provenance` | mapear subcampo a subcampo | ausência/incompletude vai para quarentena |
| Operacional: `provenance.bridgeId` e flags | trilha de integração e bloqueios automáticos | `provenance` + evento/metadata de integração | preservar como extensão tipada/evento | não descartar flags anti-inferência |
| Documental: `sourceRefs` | referências de fonte | `references.sources` | preservar identificadores | verificar existência e tipo |
| Operacional: `sourceRefs` | referências de dossiê/fontes | `references.sources` | converter cada objeto ref com tipo/id/digest | não achatar e perder digest |
| Documental: `evidenceRefs` | evidências epistêmicas | `references.evidence` | preservar | verificar alvo/digest |
| Operacional: `evidenceRefs` | links de evidência tipados | `references.evidence` | conversão estruturada | manter proveniência e digest |
| Operacional: `practiceRefs` | referências a práticas | `references.practices` | preservar tipagem | ausência no documental não significa vazio histórico |
| Documental: `challenge` / `challengeRefs` | contestação | `references.contestations` + estado epistêmico | preservar, sem inferir contestação só por existência de ref | esclarecer semântica booleana |
| Operacional: `reviewRefs` | revisão | `references.reviews` e `review` | preservar referência; detalhes somente se disponíveis | ref não prova revisão válida |
| Documental: `review` | revisão humana estruturada | `review` | mapear campos e preservar sinal humano | resultado não promove autoridade |
| Operacional: `canonRefs` | referência canônica | `references.canon` | preservar como referência | referência não é decisão |
| Documental: `authority` / `canonDecision` | autoridade e decisão explícita | `authorityDecision` | mapear somente com decisão e ator verificáveis | preservar restrição TW vigente |
| Documental: `audit` | versão e trilha do registro | `audit` | preservar datas/versão/supersedes | datas e semântica devem validar |
| Operacional: `schemaVersion` | versão/identificador legado | metadado de origem V1 | guardar no envelope de migração | não confundir versões de Record/Event |
| Operacional: `state` e transições | histórico de mudança | eventos V2 | reconstruir somente com eventos e sequência verificáveis | estado atual isolado não recria histórico |

**Regra de segurança:** cada linha deverá ser refinada em matriz executável com origem exata, exemplo real anonimizado quando aplicável, regra, validação, perdas e resultado. Nenhuma conversão de `status/state` será autorizada apenas por similaridade lexical.

## 5. Envelope histórico e resultados de migração

Proposta de envelope preservado fora do Record V2:

- `sourceSchemaVersion`;
- `sourceFamily` (DOCUMENTAL_V1 ou OPERATIONAL_LEGACY_V1);
- `sourceRecord` integral, imutável;
- `sourceDigest`;
- `migrationRuleSetVersion`;
- `migrationOutcome` (MIGRATED, MIGRATED_WITH_LOSS, QUARANTINED, NOT_MIGRATABLE);
- `lossesAndAmbiguities`;
- `humanDecisionRefs` quando exigidas.

A migração deve ser determinística e idempotente, sem alterar o original, sem completar lacunas por inferência e sem promover estado epistêmico ou canônico. Registros inválidos/incompletos permanecem consultáveis no envelope histórico e não podem ser apresentados como Record V2 válido.

## 6. Compatibilidade e coexistência propostas

Tratar como capacidades independentes:

- leitura V1 documental;
- leitura V1 operacional legado;
- escrita V1 (desabilitar em novos fluxos somente após inventário e gate);
- leitura V2;
- escrita V2;
- adaptação/consulta entre versões;
- migração auditada.

Recomendação: período de coexistência com adaptadores de leitura separados por família; escrita V2 somente após gates; não manter escrita dupla sem necessidade comprovada. O Bridge deverá produzir Record V2 e Event V2 por adaptador explícito. Telemetry deverá consumir/emitir Event V2, não inspecionar campos internos de estados do Record por convenção implícita.

Rollback deve restaurar roteamento/versão anterior sem apagar registros V2 ou envelopes de origem.

## 7. Arquitetura de integração proposta

- `lucidity-contract`: schemas, tipos, validators e factories de Record V2 e Event V2.
- `lucidity-bridge`: adaptadores versionados de Claim Dossier/Review Gate para Record/Event; não deve criar autoridade.
- `lucidity-telemetry`: validação e persistência/replay de eventos; sem semântica de aprovação autônoma.
- Consumidores (UI, APIs, jobs): declarar versões aceitas e lidar com estado não classificado/quarentena.
- Compatibilidade: pacote/adaptador de leitura V1 isolado, sem contaminar o modelo interno V2.

Nomes de pacotes, endpoints e estratégia de deployment ainda precisam ser confrontados com o monorepo completo.

## 8. Matriz de testes e critérios de aceite

1. JSON Schema V2 aceita fixtures válidas e rejeita inválidas, incluindo condicionais.
2. Runtime e schema apresentam equivalência testada em fixtures positivas/negativas.
3. Record e Event são validados por contratos separados.
4. Testes de transição rejeitam mudança sem ator, motivo, causalidade/versão ou referência exigida.
5. Aprovação exige decisão humana explícita, autoridade válida e referência; revisão isolada nunca promove canon.
6. Testes cobrem status epistêmico, revisão, autoridade e ciclo de vida independentemente.
7. Referências tipadas preservam ID, tipo, versão/digest e falhas de resolução.
8. Leitura V1 distingue as duas famílias sem coerção silenciosa.
9. Migração é determinística, idempotente, auditável e preserva byte/conteúdo lógico do original e digest.
10. Casos ambíguos/incompletos são colocados em quarentena; nenhum default inventa autoria, data, prova ou aprovação.
11. Round-trip é exigido somente onde não há perda; perdas intencionais são documentadas.
12. Bridge, Telemetry, UI, API e jobs têm testes de contrato e integração.
13. CI bloqueia divergência schema/runtime e regressões de invariantes.
14. Logs de execução e resultados são anexados ao registro de release; nenhum teste é declarado sem execução.

## 9. Questões que exigem decisão do proprietário

1. Aprovar a separação Record V2 / Event V2 como direção conceitual?
2. Aprovar identidade distinta `recordId` e `subject.subjectId`?
3. Aprovar quatro dimensões independentes (epistemic, review, authority, lifecycle), sujeitas à definição final de enums?
4. Manter BELIEVE/DOUBT/PROVE como eixos opcionais, não scores?
5. Preservar as restrições atuais de aprovação explícita por TW até eventual revisão constitucional?
6. Aceitar envelopes históricos imutáveis e quarentena como estratégia padrão de migração?
7. Autorizar próxima etapa de especificação normativa completa, schema V2 e matriz executável, ainda sem código?

## 10. Fora do escopo

- implementação de schema, runtime, tipos, Bridge, Telemetry ou UI;
- alteração de qualquer registro V1;
- migração real ou escrita dupla;
- mudança constitucional ou de autoridade;
- declarar F-01 resolvido;
- executar testes/build/CI;
- escrita em repositórios Bíblia HNK-MAV ou HNK-KODE.

## 11. Conclusão e estado

Esta proposta responde à Fase B em nível conceitual e preliminar. A matriz cobre os campos identificados na inspeção atual, mas ainda não é completa/executável: faltam inventário de todos os consumidores, inspeção dos produtores/fixtures/dados e decisão semântica dos campos ambíguos.

**Estado:** DRAFT NÃO NORMATIVO, aguardando avaliação/aprovação do proprietário. Nenhuma implementação ou migração foi realizada.
