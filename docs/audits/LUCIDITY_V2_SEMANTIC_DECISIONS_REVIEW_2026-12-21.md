# Lucidity V2 — Revisão técnica das questões semânticas do F-01

- **Data:** 2026-12-21
- **Estado:** RELATÓRIO DE REVISÃO / RECOMENDAÇÕES PARA DELIBERAÇÃO — NÃO NORMATIVO
- **Base decisória:** DEC-2026-12-21-009
- **Base técnica:** T04, baseline Lucidity V1, especificação V2 V0.2 e schemas candidatos.
- **HEAD revalidado:** `638e36e7b439960706fda3d814b7a91a045dd2f3`
- **Escopo:** revisão documental e estática; nenhuma alteração de runtime, schema ou dado.

## 1. Resultado executivo

A direção V2 aprovada pela DEC-009 permanece adequada: preservar V1 historicamente, criar contrato V2 único e migrar somente por regras explícitas. A especificação V0.2 é uma base consistente, mas ainda não deve ser promovida a normativa.

A revalidação confirma que o pacote `packages/lucidity-contract` segue o modelo documental V1 (`id/kind/statement/status/provenance/epistemic/audit`). A incompatibilidade sistêmica está nas fronteiras: `lucidity-bridge`, `lucidity-telemetry`, seus testes e documentação L1/L2 continuam produzindo ou consumindo o modelo operacional legado (`subjectId/subjectType/state/axes/*Refs`). O baseline anterior já havia identificado esse deslocamento do problema para a integração.

**Conclusão:** F-01 permanece aberto no nível sistêmico. A especificação V2 deve fechar as decisões abaixo antes de ser normativa; a implementação continua dependente de autorização separada.

## 2. Evidências revalidadas

| Artefato | SHA do blob | Observação |
|---|---|---|
| `packages/lucidity-contract/lucidity-record-v1.schema.json` | `256e94ad6be447d4712002956c7a3f28ae15d14b` | Schema documental V1. |
| `packages/lucidity-contract/src/index.mjs` | `954a7946cf811d8af62743c56b34f83d707a49c1` | Valida o modelo documental e rejeita propriedades desconhecidas. |
| `packages/lucidity-bridge/src/index.mjs` | `e557c98561440fd621ff0dcf2bbcd1ac89a19994` | Constrói registros no formato operacional legado e chama o contrato documental atual. |
| `packages/lucidity-telemetry/src/index.mjs` | `237cc9cc6ef3ab382af8fba7f88d5cc6d4929ac3` | Lê `subjectId/state` e valida os registros pelo contrato documental atual. |
| `docs/audits/LUCIDITY_V1_BASELINE_AND_CONSUMER_INVENTORY_2026-12-21.md` | `a74fecb13b274d9498d84c4fbe966bfc9fe61b85` | Registra incompatibilidade nas fronteiras e cobertura incompleta do inventário. |

A inspeção foi estática. Não foram executados testes, build, typecheck, CI ou E2E. A busca de código não foi tratada como prova de ausência. O HEAD e os SHAs acima identificam a fotografia consultada; novas alterações exigem revalidação.

## 3. Recomendações para as questões abertas

### Q1 — Enums candidatos

**Recomendação:** manter os vocabulários V0.2 como candidatos de trabalho, sem ampliar enums durante a implementação. Antes da aprovação, publicar uma tabela de definição, exemplos positivos/negativos e fronteiras semânticas para cada valor.

Pontos que exigem atenção:
- `OBSERVED` e `REPORTED` descrevem o modo de registro, não a verdade da interpretação.
- `SUPPORTED` deve sempre ser relativo ao `proofScope` e à evidência adequada; não equivale a certeza absoluta.
- `UNRESOLVED` significa questão examinada sem resolução; `NOT_ASSESSED` significa ainda não avaliada.
- `REJECTED_AT_SCOPE` é resultado de revisão delimitado ao escopo, não rejeição canônica.

### Q2 — Sujeito opcional

**Recomendação:** aprovar `subject` opcional no Record. Quando houver sujeito identificável, `subjectId` e `subjectType` devem aparecer juntos; não criar sujeito fictício, valor sentinela ou inferência a partir de `recordId`. A ausência de `subject` deve significar apenas que o registro não declara um sujeito identificável.

O schema já exige os dois campos dentro do objeto `subject`, mas não pode determinar sozinho se um sujeito conhecido foi omitido. Essa regra deve ser validada no domínio e coberta por testes.

### Q3 — Eixos BELIEVE / DOUBT / PROVE

**Recomendação:** aprovar os três valores `PRESENT`, `ABSENT`, `UNASSESSED`, com `basis` obrigatório para cada eixo atribuído. A ausência de uma chave de eixo significa “não atribuído”; não deve ser convertida em `ABSENT`. Os eixos não são scores, probabilidades ou níveis de maturidade.

O schema candidato já exige `value` e `basis` por eixo. Runtime deverá preservar essa regra e não atribuir eixos por inferência automática.

### Q4 — Decisão de autoridade para rejeição e supersessão

**Recomendação:** exigir decisão humana explícita TW para `HNK_APPROVED`, `HNK_REJECTED` e `SUPERSEDED`, cada qual com outcome correspondente, referência e escopo. Isso mantém a simetria de governança sem confundir revisão com autoridade.

Delimitação recomendada:
- `APPROVED` requer referência canônica aplicável.
- `REJECTED` registra decisão e escopo, sem apagar o registro.
- `SUPERSEDED` exige referência ao sucessor e preserva o histórico anterior.
- A autenticação de que o ator é TW autorizado é regra de domínio/runtime; `actorType=HUMAN` no schema não comprova identidade.

### Q5 — Transições reversas, reabertura e revogação

**Recomendação:** não permitir edição retroativa nem reversão silenciosa de eventos. Reabertura de revisão deve gerar novo evento de revisão, ligado à revisão anterior. Correção ou revogação de autoridade deve gerar evento explícito, referenciar a decisão substituída e preservar o estado histórico.

A especificação deve decidir se a revogação será um evento próprio (por exemplo, `AUTHORITY_REVOKED`) ou uma decisão formal de supersessão com semântica expressamente definida. Não reutilizar `SUPERSEDED` para significar revogação se o sucessor não estiver identificado.

### Q6 — Unicidade e namespace de IDs

**Recomendação:** IDs de Record e Event devem ser imutáveis e globalmente únicos dentro do domínio de persistência, com namespace explícito do ambiente/projeto quando houver múltiplos domínios. A estratégia concreta (UUID, ULID ou identificador próprio) deve ser escolhida antes da implementação.

JSON Schema valida formato, não unicidade global. A unicidade precisa de índice/registry e testes de concorrência/idempotência. Não presumir que IDs V1 sejam globalmente únicos; colisões devem ser detectadas e tratadas na migração.

### Q7 — changeSet e replay

**Recomendação:** manter eventos append-only, mas não aprovar ainda o formato atual de `changeSet` sem regras adicionais. Definir:
- formato canônico de caminho;
- campos obrigatórios por operação (ADD, REPLACE, REMOVE);
- distinção entre valor ausente e valor explicitamente nulo;
- ordem determinística das operações;
- versão anterior/posterior;
- digest do estado anterior e posterior;
- política de checkpoint e replay;
- rejeição de eventos duplicados, fora de ordem ou com lacunas.

A escolha entre diff e snapshot não deve ser implícita. Recomenda-se evento com mudança determinística e digest, acompanhado de snapshots/checkpoints para recuperação; o evento deve ser suficiente para auditar o que mudou. Essa recomendação precisa ser confirmada na especificação.

### Q8 — Envelope de migração e digest

**Recomendação:** preservar o payload V1 original sem alteração e definir precisamente o que é hasheado. Separar, se os bytes originais estiverem disponíveis:
1. digest dos bytes originais;
2. digest de uma representação JSON canônica, com algoritmo e versão de canonicalização declarados.

O envelope deve registrar família V1, versão/schema de origem, commit/ref quando aplicável, regra de migração, ator, data, resultado, perdas, ambiguidades e revisão humana. Se só houver objeto já desserializado e não os bytes originais, declarar essa limitação; não afirmar preservação byte a byte.

### Q9 — Implementação

**Recomendação:** manter a implementação como gate separado. A aprovação da semântica e da especificação não deve ser interpretada como autorização automática para alterar runtime, Bridge, Telemetry, tipos, APIs, UI, schemas V1 ou dados reais.

A implementação deve começar em branch isolada, com fixtures, validador Draft 2020-12 compatível, testes diferenciais schema/runtime, testes de integração de Bridge/Telemetry e plano de rollback. A migração real exige autorização própria após os testes.

## 4. Lacunas técnicas adicionais encontradas nos schemas candidatos

1. **Sujeito conhecido:** o schema valida a forma do objeto `subject`, mas não consegue garantir que um sujeito conhecido não foi omitido. Exige regra de domínio.
2. **Revisão rejeitada no escopo:** a condição atual exige objeto `review` para `REVIEWED`, mas não define se `REJECTED_AT_SCOPE` também deve exigir evidência de revisão. Recomenda-se exigir `review` para ambos os estados que declaram revisão concluída.
3. **Decisão aprovada:** `authorityDecision` permite `canonRef` opcional. Confirmar se `HNK_APPROVED` sempre requer referência canônica e, se sim, tornar a exigência condicional.
4. **Evento e mudança:** `changeSet` não condiciona `before` e `after` à operação ADD/REPLACE/REMOVE. Uma instância pode passar pela estrutura sem descrever uma mudança reproduzível.
5. **Evento e transições:** o schema cobre condições básicas de criação, atualização e tipo humano para decisão de autoridade, mas não expressa todas as invariantes entre tipos de evento, estados, referências e sequência. Regras dependentes do estado anterior permanecem no runtime.
6. **Identidade do ator:** `actorType=HUMAN` não autentica TW nem comprova autorização. Exigir validação de identidade/autoridade no serviço.
7. **Unicidade:** `recordId` e `eventId` não têm unicidade global verificável pelo JSON Schema; exigir persistência/registry e testes.

Esses pontos são observações estáticas sobre os schemas candidatos, não falhas de validação formal: nenhum validator Draft 2020-12 foi executado nesta revisão.

## 5. Sequência recomendada de fechamento

1. Deliberar Q1–Q8 e os pontos adicionais da seção 4.
2. Atualizar especificação, schemas Record/Event e matriz V1→V2 na mesma versão candidata.
3. Fazer revisão cruzada de consistência entre dicionário, invariantes, schemas e regras de migração.
4. Submeter a versão consolidada ao proprietário para aprovação normativa.
5. Somente após aprovação normativa, solicitar autorização específica para implementação.
6. Implementar e executar testes em branch controlada; não migrar dados reais até gate posterior.

## 6. Limites e estado

- Nenhum código, schema, tipo, Bridge, Telemetry, API, UI ou dado foi alterado.
- Nenhuma migração foi executada.
- Nenhum teste, build, typecheck, CI, E2E ou validação formal Draft 2020-12 foi executado.
- Nenhuma alteração foi feita em HNK-KODE ou Bíblia HNK-MAV.
- V1 permanece preservada; V2 continua candidata e não normativa.
- F-01 continua aberto até especificação aprovada, implementação e conformidade comprovada.

**Resultado:** revisão técnica concluída; recomendações preparadas para deliberação do proprietário.