# CHAT-019 — Revalidação do baseline Lucidity V1

- **Data:** 2026-12-21
- **Projeto:** CODEX-HNK
- **Estado:** FASE A DOCUMENTADA COM LIMITES; F-01 SISTÊMICO PERMANECE ABERTO
- **Base:** DEC-2026-12-21-009 e plano Lucidity V2 V0.1.

## 1. Autorização e execução

O proprietário respondeu `as`, seguindo a convenção de aprovação e avanço pela melhor recomendação. Foi executada a revalidação documental/estática do baseline Lucidity no HEAD `72b634cb12e4a8a76a1f8aae15c325b998541278`.

## 2. Resultado central

O pacote `lucidity-contract` atual valida o modelo documental do schema V1 (`id/kind/statement/status/provenance/epistemic/audit`). Entretanto, bridge e telemetry continuam usando o modelo operacional legado (`subjectId/state/axes/*Refs`), incompatível com o contrato importado. Os testes de bridge também importam nomes de funções que não aparecem nos exports atuais. Documentação L1/L2 permanece semanticamente alinhada ao modelo antigo.

O achado F-01 não está resolvido no escopo sistêmico; a divergência passou a existir entre contrato central e consumidores.

## 3. Artefato publicado

Relatório: `docs/audits/LUCIDITY_V1_BASELINE_AND_CONSUMER_INVENTORY_2026-12-21.md`, com caminhos, dependências, SHAs disponíveis, incompatibilidades estáticas, cobertura e limites.

## 4. Limitações

A árvore Git foi obtida sem truncamento (3.342 entradas). A busca de código retornou zero resultados com `incomplete_results=true`, não sendo evidência de ausência. O inventário de consumidores é inicial, não exaustivo. Nenhum teste, build, typecheck, CI ou E2E foi executado. As conclusões de incompatibilidade são estáticas.

## 5. Próxima etapa

Preparar a proposta normativa Lucidity V2 e a matriz de correspondência das duas famílias de dados V1, além da arquitetura de integração e plano de compatibilidade. Não implementar até submissão/aprovação do plano técnico.
