# CHAT-2026-12-21-021 — Especificação técnica candidata Lucidity V2

- **Data:** 2026-12-21
- **Autorização:** `AS` para avançar da proposta conceitual à especificação técnica V2 com schemas e matriz detalhada.
- **Estado:** DOCUMENTAÇÃO CANDIDATA PUBLICADA; NÃO NORMATIVA; SEM IMPLEMENTAÇÃO.

## Trabalho realizado

Publicados:
- `docs/architecture/LUCIDITY_V2_TECHNICAL_SPEC_V0.2_DRAFT.md`: dicionário de campos, invariantes, eventos, transições, migração, compatibilidade e gates.
- `packages/lucidity-contract/lucidity-record-v2.schema.json`: schema candidato Record V2.
- `packages/lucidity-contract/lucidity-event-v2.schema.json`: schema candidato Event V2.
- `docs/architecture/LUCIDITY_V1_TO_V2_MAPPING_RULES_V0.1_DRAFT.json`: catálogo legível por máquina das regras preliminares de mapeamento.

## Decisões de desenho explicitadas como candidatas

- Record e Event separados.
- recordId separado de subject.subjectId.
- Dimensões epistemológica, revisão, autoridade e ciclo de vida separadas.
- Eixos BELIEVE/DOUBT/PROVE opcionais e não numéricos, com basis explícita.
- Aprovação canônica exige decisão TW explícita.
- Histórico V1 preservado e casos ambíguos em quarentena.
- Eventos não são reconstruídos a partir de snapshots isolados.

## Limites

Schemas foram escritos como JSON e publicados; isso não equivale a validação formal por JSON Schema Draft 2020-12. Não foram executados validators, runtime, testes, build, typecheck, CI ou E2E. Não houve inventário completo de todos os consumidores/dados. A matriz é um catálogo de regras, não um migrador executável.

Nenhum código de produção, runtime, tipos, Bridge, Telemetry, UI, API, schema V1 ou dado real foi alterado. F-01 permanece aberto. A proposta ainda aguarda aprovação do proprietário; não é contrato vigente.

## Próximo gate

Revisão do proprietário sobre enums, semântica dos eixos, sujeito opcional, autoridade, transições, eventos e envelope de migração. Só depois de aprovação documental específica preparar plano de implementação; a implementação dependerá de autorização separada.

## Publicação

Os commits e links individuais constam no índice central atualizado após a publicação.
