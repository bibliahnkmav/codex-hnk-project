# CHAT-2026-12-22-049 — CODEX-HNK como grimório teórico e prático

- **Data:** 2026-12-22
- **Projeto:** CODEX-HNK
- **Repositório canônico:** `bibliahnkmav/codex-hnk-project`
- **Estado:** REGISTRADO
- **Decisão relacionada:** DEC-2026-12-22-017

## 1. Correção de escopo pelo proprietário

O proprietário esclareceu que este fluxo não deve desenvolver pesquisa específica sobre Espiritismo, que está sendo conduzida em outro chat do projeto. Aqui o objeto é o CODEX-HNK como produto.

Definição explícita: **CODEX-HNK é um grimório teórico e prático, construído diretamente no repositório GitHub. O aplicativo é futuro e apenas consumirá o repositório.**

## 2. O que significa construir o produto

O trabalho deste fluxo deve se concentrar em:
- fundamentos, teoria e modelos de conhecimento;
- arquitetura editorial e estrutura navegável do grimório;
- pilares, domínios, verbetes, relações, símbolos e correspondências;
- métodos e procedimentos documentados;
- práticas com finalidade, fontes, pré-requisitos, instruções, limites, segurança e estado de autorização;
- laboratório de pesquisa e criação;
- proveniência, versionamento, revisão e governança;
- ligações explícitas entre teoria, método, prática e evidências.

A unidade de conteúdo deve ser acessível, compreensível e utilizável diretamente pelo GitHub, sem depender de app, banco remoto ou serviço externo.

## 3. Separação de responsabilidades

- Chats por domínio/tradição produzem a pesquisa substantiva correspondente.
- Este fluxo constrói o produto CODEX-HNK, seus padrões, arquitetura de conhecimento, organização do grimório e mecanismos de integração governada.
- Não duplicar nem antecipar a pesquisa temática do outro chat.
- Não confundir interface visual com produto; a interface é somente uma forma futura de consumo.

## 4. Base documental encontrada no repositório

- `docs/lab/HNK-LIVING-GRIMOIRE-UI-V1.md` já declara o conceito: grimório + grafo de conhecimento + laboratório + artefato computacional.
- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md` contém princípios de produto, domínios, práticas, privacidade e limites.
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md` descreve uma jornada inicial, mas é especificação de experiência, não substitui o corpo de conteúdo do grimório.
- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md` define descoberta e admissão de práticas, com níveis LISTED, PREVIEWABLE e EXECUTABLE e critérios de evidência.
- A estrutura atual tem fundamentos, conteúdo, canon, KNOWLEDGE, contracts, schemas, packages, docs, laboratório e testes; portanto há matéria real para organizar e consolidar diretamente no repositório.

## 5. Direção operacional

Priorizar a arquitetura editorial e o conteúdo do grimório no GitHub. Não retomar implementação de `apps/web-static` nem transformar bloqueios do app em trabalho prioritário. A próxima entrega deve ser um artefato central do produto, não uma tela.

A presença de uma instrução prática no repositório não significa autorização automática de execução; toda prática deve declarar fonte, finalidade, pré-requisitos, limites, riscos, consentimento quando aplicável, revisão e estado de autorização.
