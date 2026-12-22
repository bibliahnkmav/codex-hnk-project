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


## 6. Definição do produto CODEX-HNK — grimório teórico e prático

O CODEX-HNK é desenvolvido como um **grimório teórico e prático**, diretamente no repositório. Não é apenas uma base técnica que aguarda uma interface, nem um aplicativo em construção.

Seu corpo de produto deve reunir, de forma navegável e versionada:

- **Fundamentos e teoria:** princípios, cosmologia/ontologia declarada, conceitos, sistemas, escolas, tradições e modelos, sempre com atribuição, fontes e estado epistemológico.
- **Conhecimento estruturado:** pilares, domínios, verbetes, relações, símbolos, correspondências e mapas conceituais, sem presumir equivalência onde ela não foi demonstrada.
- **Métodos e procedimentos:** métodos de estudo, análise, experimentação documental, criação e avaliação, com finalidade, condições, limites e critérios de registro.
- **Práticas:** instruções práticas governadas, com pré-requisitos, materiais quando aplicáveis, sequência, possibilidade de interrupção, riscos, cuidados, fonte, revisão e estado de autorização. A presença de uma prática no repositório não significa autorização automática para executá-la.
- **Laboratório e criação:** espaço documental para hipóteses, projetos, artefatos, símbolos e experimentos, preservando autoria, proveniência, versões, evidências e distinção entre proposta e conteúdo aprovado.
- **Governança e rastreabilidade:** decisões humanas, revisão, direitos, segurança, histórico de alterações e ligações entre teoria, método, prática e fontes.

O conceito já expresso em `docs/lab/HNK-LIVING-GRIMOIRE-UI-V1.md` — **grimório + grafo de conhecimento + laboratório + artefato computacional** — deve ser entendido como definição do produto no repositório. A interface visual é uma possível forma futura de navegação, não o produto em si.

### Critério de conclusão de uma unidade de conhecimento

Uma unidade relevante do grimório deve permitir ao leitor identificar:
1. o que está sendo apresentado e em qual domínio;
2. de onde vem a informação e qual sua proveniência;
3. o que é fonte, descrição, interpretação, hipótese ou decisão HNK;
4. como se relaciona com outros conceitos e conteúdos;
5. se possui método ou aplicação prática associada;
6. quais são os limites, riscos, pré-requisitos e estado de autorização da aplicação;
7. como revisar, contestar ou atualizar o conteúdo sem apagar seu histórico.

### Fronteira com os chats de pesquisa por domínio

Chats dedicados a tradições, escolas ou temas específicos podem produzir pesquisas e conteúdos de domínio. Este fluxo de CODEX-HNK trata da construção do produto, da sua arquitetura de conhecimento, dos padrões editoriais e práticos, da organização do grimório e da integração governada dos materiais. Não deve assumir nem duplicar a pesquisa substantiva que está sendo conduzida em outro chat.
