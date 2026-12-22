# Lucidity V2 V0.3 — Revisão crítica cruzada

- **Data:** 2026-12-22
- **Estado:** REVISÃO DOCUMENTAL CONCLUÍDA COM CORREÇÕES
- **Escopo autorizado:** coerência entre especificação técnica, schemas Record/Event e catálogo de migração.
- **Limite:** não normativa; não substitui V1; não autoriza implementação ou migração.

## 1. Resultado executivo

A revisão encontrou quatro inconsistências materiais entre a especificação e os schemas candidatos. As correções foram aplicadas aos artefatos V0.3 existentes, preservando a trilha de commits do GitHub. O catálogo de migração V0.2 foi conferido em relação às regras de identidade, proveniência, estados, quarentena e envelope; não foi identificada contradição material que justificasse alteração nesta etapa.

## 2. Achados e correções

### CR-01 — Condição impossível para revisão rejeitada

- **Local:** schema Record V0.3, condicionais de `review` e `reviewStatus`.
- **Problema:** a regra que exigia `review` também impunha `reviewStatus=REVIEWED`. Isso entrava em conflito com a regra que exige `review` para `REJECTED_AT_SCOPE`, tornando essa combinação inválida.
- **Correção:** a presença de `review` agora permite somente `REVIEWED` ou `REJECTED_AT_SCOPE`; as condicionais específicas continuam exigindo revisão completa e outcome correspondente.
- **Resultado esperado:** ambos os estados podem ser representados sem contradição lógica.

### CR-02 — Autoridade TW não exigida em todas as decisões

- **Local:** schema Record V0.3, condicionais de `HNK_REJECTED`, `SUPERSEDED` e `REVOKED`.
- **Problema:** somente `HNK_APPROVED` exigia `decidedBy=TW`, embora a especificação atribuísse explicitamente as decisões de rejeição, supersessão e revogação a TW.
- **Correção:** as três condicionais agora exigem `authorityDecision.decidedBy=TW`, além dos outcomes e referências já previstos.
- **Limite preservado:** schema verifica a declaração do campo; autenticação e autorização real da identidade TW continuam responsabilidade do serviço/runtime.

### CR-03 — Vocabulários incompletos na tabela principal da especificação

- **Local:** dicionário Record e Event da especificação V0.3.
- **Problema:** `REVOKED`, `AUTHORITY_REVOKED` e `REVIEW_REOPENED` apareciam nas regras detalhadas e schemas, mas estavam ausentes das listas principais.
- **Correção:** enums e descrições das tabelas foram alinhados com os estados e eventos já definidos nas seções de transição e nos schemas.

### CR-04 — Identificação e referência cruzada dos schemas

- **Local:** `$id` dos schemas Record/Event e `$ref` do Event.
- **Problema:** os identificadores dos schemas não distinguiam explicitamente a versão candidata e a referência do Event apontava para um nome de arquivo, não para o identificador declarado pelo Record.
- **Correção:** IDs únicos para os documentos V0.3 e referência absoluta do Event para `$defs/reference` do Record V0.3.
- **Resultado esperado:** resolução inequívoca quando ambos os schemas forem registrados por seus IDs declarados.

## 3. Conferência do catálogo de migração

Foram conferidas as regras principais:
- famílias DOCUMENTAL_V1 e OPERATIONAL_LEGACY_V1 mantidas separadas;
- `recordId` não derivado de `subjectId`;
- status/estado legado sem promoção automática de epistemologia ou autoridade;
- proveniência, autoria, data, evidência e decisão não inferidas;
- eixos ausentes não interpretados como ABSENT;
- envelope original, digests de bytes e JSON canônico distinguidos;
- snapshots não usados para reconstruir eventos ausentes;
- quarentena para colisões, ambiguidades e dados insuficientes.

O catálogo permanece documental, não executável e não normativo.

## 4. Limites da verificação

- Os JSONs foram recuperados do GitHub e processados por parser JSON.
- As correções foram conferidas por inspeção estrutural e consistência textual.
- **Não** foi executado validator formal JSON Schema Draft 2020-12.
- **Não** foram executados testes positivos/negativos, runtime, Bridge, Telemetry, typecheck, build, CI ou E2E.
- A resolução real dos IDs e referências ainda deve ser confirmada por validator compatível na etapa de implementação/validação formal.
- F-01 permanece aberto até aprovação normativa, implementação alinhada e evidência de conformidade.

## 5. Conclusão e próximo gate

A revisão crítica documental V0.3 está concluída com quatro correções materiais. Não foi identificada necessidade de reabrir o desenho conceitual ou ampliar o escopo para infraestrutura.

**Próximo gate:** deliberação explícita do proprietário sobre aprovação normativa da especificação e schemas V0.3. A autorização para implementação continua sendo decisão separada.

## 6. Elemento CODEX e progresso

- **Elemento:** T04 — remediação documental do achado F-01 / Lucidity V2.
- **Etapa concluída:** revisão cruzada e correções da candidata V0.3.
- **Falta:** aprovação normativa; depois, autorização independente para implementação; validação formal e testes na fase própria.
