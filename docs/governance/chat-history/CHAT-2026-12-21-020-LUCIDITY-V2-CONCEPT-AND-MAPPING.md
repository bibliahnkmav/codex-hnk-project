# CHAT-2026-12-21-020 — Proposta conceitual Lucidity V2 e matriz V1→V2

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Etapa:** Fase B — definição conceitual e contrato preliminar
- **Autorização:** resposta `AS` do proprietário; interpretação operacional registrada no projeto: aprovar a melhor recomendação e seguir.
- **Base:** DEC-2026-12-21-009; plano V0.1; relatório de baseline Fase A.
- **Estado:** PROPOSTA DOCUMENTAL PUBLICADA — NÃO NORMATIVA.

## 1. Solicitação e decisão operacional

O proprietário respondeu `AS` após a recomendação de iniciar a Fase B: elaborar proposta normativa Lucidity V2, matriz de correspondência dos dois modelos V1, arquitetura de integração e plano de compatibilidade/testes. A resposta foi tratada como autorização para executar a etapa documental, não como aprovação antecipada de campos ou semânticas ainda não submetidos.

## 2. Evidências reconsultadas

Foram recuperados diretamente do HEAD os seguintes arquivos:
- `packages/lucidity-contract/lucidity-record-v1.schema.json`;
- `packages/lucidity-contract/src/index.mjs`;
- `packages/lucidity-bridge/src/index.mjs`;
- `packages/lucidity-telemetry/src/index.mjs`;
- `docs/architecture/CODEX_LUCIDITY_INTEGRATION_V1.md`;
- `docs/architecture/CODEX_LUCIDITY_L2_BRIDGE_V1.md`.

A leitura confirmou:
- o contrato documental V1 usa `id/kind/statement/status/provenance/epistemic/audit`, com `authority`, `challenge`, `review` e `canonDecision` opcionais/condicionais;
- o Bridge constrói objetos operacionais com `subjectId/subjectType/state/axes` e referências específicas, mas os entrega a `createLucidityRecord`/ `assertLucidityRecord` do contrato documental;
- Telemetry valida os objetos pelo contrato documental e em seguida lê `subjectId/state`;
- a documentação de integração define distinções entre experiência, interpretação, evidência, revisão e canon, além dos eixos BELIEVE/DOUBT/PROVE e invariantes anti-inferência.

Estas observações são estáticas. Não foram executados testes, build, typecheck, CI ou E2E.

## 3. Trabalho realizado

Criado:
- `docs/architecture/LUCIDITY_V2_CONCEPT_AND_V1_MAPPING_V0.1_DRAFT.md`

A proposta:
- separa Lucidity Record V2 e Lucidity Event V2;
- distingue identidade do registro e identidade do sujeito;
- propõe dimensões independentes para epistemologia, revisão, autoridade e ciclo de vida;
- mantém BELIEVE/DOUBT/PROVE como eixos analíticos opcionais, sem score;
- preserva proveniência, referências tipadas, revisão explícita e restrições de autoridade;
- apresenta matriz preliminar dos campos das duas famílias V1;
- propõe envelope histórico imutável, digest, regras versionadas, quarentena e resultados de migração;
- separa leitura/escrita V1 e V2 e define arquitetura de integração;
- estabelece matriz de testes e questões reservadas à decisão do proprietário.

## 4. Limites e pendências

A matriz é preliminar, não executável nem completa. Não houve varredura integral de consumidores, produtores, persistência, fixtures e dados. Os enums propostos são rascunhos. A relação entre valores de `status` documental e `state` operacional não foi resolvida por inferência. Os contratos Record/Event e sua serialização ainda precisam de especificação normativa.

Nenhum código, schema, runtime, tipo, API, dado ou projeto conectado foi alterado. Nenhuma migração foi realizada. F-01 permanece aberto.

## 5. Próximo gate

Submeter a proposta ao proprietário. Somente após aprovação explícita avançar para a especificação normativa completa, JSON Schema V2, matriz executável V1→V2 e plano de compatibilidade detalhado. Implementação continua fora da autorização atual.

## 6. Publicação

- Proposta V0.1: commit `1aeff2bb8470008981b5af8e6bb35e8973b91d98`.
