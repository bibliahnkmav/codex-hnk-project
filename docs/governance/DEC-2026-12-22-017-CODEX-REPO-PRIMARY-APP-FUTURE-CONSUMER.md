# DEC-2026-12-22-017 — Prioridade do repositório CODEX-HNK sobre consumidores de aplicativo

- **Data:** 2026-12-22
- **Estado:** APROVADA PELO PROPRIETÁRIO
- **Decisão:** CODEX-HNK no GitHub é o produto principal e fonte de verdade; aplicativos são consumidores futuros.
- **Relacionada:** DEC-2026-12-22-016; proposta de ajuste arquitetural 4B.2 V0.1.
- **Escopo:** governança e prioridade de execução do projeto.

## 1. Decisão do proprietário

O desenvolvimento do CODEX-HNK deve acontecer integralmente e de forma consultável no repositório GitHub. O aplicativo não é o produto central, não é a fonte de verdade e não pode bloquear a evolução do repositório.

O repositório deve concentrar:
- conteúdo e conhecimento estruturado;
- arquitetura, modelos, contratos e schemas;
- critérios metodológicos e de validação;
- decisões, governança e histórico dos chats;
- registros de pesquisa, evidências, proveniência e compatibilidade;
- mecanismos de publicação, exportação e interoperabilidade;
- documentação suficiente para compreensão, manutenção e contribuição diretamente pelo GitHub.

Aplicativos poderão consumir esse conteúdo no futuro, sem deslocar a autoridade do repositório.

## 2. Consequência para a Etapa 4B.2

A aprovação anterior do ajuste arquitetural de consumidor estático é reconhecida como direção técnica futura: se/quando houver interface, ela será separada do app com endpoints privados e consumirá artefatos publicados pelo repositório.

**A implementação de `apps/web-static` fica postergada e não é prioridade de execução neste momento.** Não será tratada como requisito para o CODEX-HNK avançar, nem como bloqueio para conteúdo, contratos, pesquisa ou governança.

O trabalho parcial já feito em 4B.2-A (lockfile, servidor estático e testes) permanece registrado. PR #110 foi integrado em 2026-12-22 (merge commit `3bfd641f0f3e30733b4420f1f14ed7665c6b298d`); isso integrou apenas infraestrutura parcial de 4B.2-A, não criou `apps/web-static` nem concluiu o E2E. O CI pós-merge confirmou instalação e testes do servidor estático, mas o build falhou novamente nos Route Handlers privados `/api/research/artifacts` e `/api/correspondences`; Playwright foi ignorado. A implementação de interface continua postergada por esta decisão.

## 3. Prioridade operacional

A ordem de prioridade passa a ser:
1. consolidar e ampliar o núcleo do CODEX-HNK no repositório;
2. desenvolver conteúdo, modelos, pesquisa e governança de forma incremental;
3. completar contratos, proveniência, validação e publicação documental quando necessários ao núcleo;
4. manter interfaces como consumidores independentes e adiáveis;
5. retomar app apenas quando houver necessidade clara de consumo e o núcleo estiver suficientemente consolidado.

Evitar ciclos de infraestrutura e auditoria sem entrega de conteúdo. Toda validação técnica deve servir a uma entrega concreta do repositório.

## 4. Limites

- GitHub continua sendo o ambiente integral de acesso ao CODEX-HNK.
- Não migrar a fonte de verdade para app, banco remoto ou serviço externo.
- Não alterar o conteúdo dos repositórios da Bíblia HNK-MAV ou HNK-KODE sem autorização específica.
- A Etapa 5 Lucidity V2 continua dependendo de decisão própria; esta decisão não a autoriza.
- A decisão não aprova publicação de Records reais nem habilita escrita pela interface.
- Os chats continuam registrados separadamente de decisões e conteúdos.

## 5. Resultado esperado

O CODEX-HNK deve permanecer utilizável, compreensível, pesquisável e evolutivo diretamente no GitHub, mesmo que nenhum aplicativo seja desenvolvido ou publicado.

**Aprovação:** mensagem do proprietário em 2026-12-22: “AS. mas quero saber se o codex em si esta sendo trabalhado, o app é algo futuro que vai consumir o repo”.
