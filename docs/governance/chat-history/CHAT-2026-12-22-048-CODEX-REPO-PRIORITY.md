# CHAT-2026-12-22-048 — Prioridade do CODEX-HNK como produto principal

- **Data:** 2026-12-22
- **Projeto:** CODEX-HNK
- **Repositório canônico:** `bibliahnkmav/codex-hnk-project`
- **Estado:** REGISTRADO
- **Decisão:** DEC-2026-12-22-017

## 1. Esclarecimento do proprietário

O proprietário confirmou que deseja saber se o CODEX-HNK em si está sendo desenvolvido e esclareceu a arquitetura pretendida: o aplicativo é algo futuro que consumirá o repositório.

A resposta operacional é afirmativa: o trabalho principal ocorre no próprio repositório, em documentação, governança, modelos, contratos, schemas, pesquisa e mecanismos de validação/publicação. O app não é a fonte de verdade e não deve bloquear a evolução do Codex.

## 2. Decisão registrada

- Priorizar o CODEX-HNK no GitHub como produto principal e fonte de verdade.
- Tratar interfaces como consumidores futuros e independentes.
- Postergar a implementação de `apps/web-static`; o ajuste arquitetural aprovado permanece como direção futura, não como prioridade atual.
- Retomar desenvolvimento do app somente quando houver necessidade concreta de consumo e o núcleo do repositório estiver suficientemente consolidado.
- Priorizar conteúdo e pesquisa sobre ciclos prolongados de infraestrutura.
- Preservar os limites de DEC-016 e a necessidade de aprovação própria para a Etapa 5.

## 3. Estado técnico observado

O núcleo Lucidity V2 já possui contratos Record/Event V0.3 aprovados documentalmente, validação formal de schemas, tipos e parsers, Store SQLite append-only, Bridge e Telemetry V2. A Etapa 4B.1 foi planejada/implementada como leitura e publicação controlada. A tentativa de exportar `apps/web` como estático encontrou incompatibilidade com seus 23 Route Handlers privados.

Esse bloqueio pertence ao consumidor web, não ao núcleo do Codex. Não invalida o trabalho do repositório e não deve interromper o desenvolvimento do núcleo.

## 4. Diretriz para as próximas entregas

PR #110 foi integrado em 2026-12-22 (merge commit `3bfd641f0f3e30733b4420f1f14ed7665c6b298d`) antes da conclusão deste registro. O merge integrou o lockfile e servidor estático de teste, entre outros ajustes de suporte, mas não criou `apps/web-static` nem concluiu o build/export. O CI pós-merge falhou no build de `apps/web` pelos Route Handlers privados `/api/research/artifacts` e `/api/correspondences`; o E2E de navegador não executou. A decisão repo-first posterga novas implementações de interface.

A próxima recomendação deve identificar uma entrega substantiva do CODEX-HNK no repositório — conteúdo, pesquisa, modelo, governança ou contrato necessário — e mostrar progresso e pendências. Não iniciar outra frente de app apenas para manter a sequência de etapas.
