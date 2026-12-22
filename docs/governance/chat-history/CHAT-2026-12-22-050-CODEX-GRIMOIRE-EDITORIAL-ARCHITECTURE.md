# CHAT-2026-12-22-050 — Arquitetura editorial do CODEX-HNK como grimório

- **Data:** 2026-12-22
- **Projeto:** CODEX-HNK
- **Repositório canônico:** `bibliahnkmav/codex-hnk-project`
- **Estado:** PRIMEIRA PROPOSTA EDITORIAL PUBLICADA — AGUARDA REVISÃO
- **Autorização:** AS do proprietário para desenvolver a arquitetura editorial central do grimório.

## 1. Escopo confirmado

O proprietário confirmou que este fluxo constrói o CODEX-HNK como produto: um grimório teórico e prático diretamente no repositório. A pesquisa substantiva sobre tradições específicas pertence a chats próprios e não deve ser duplicada aqui. O aplicativo é futuro consumidor e não é pré-requisito.

## 2. Verificação documental direcionada

Foram consultados os documentos existentes:
- `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md`
- `docs/library/HNK-7-PILLARS.md` e `docs/library/HNK-7X7-CANON-RECONCILIATION.md`
- `docs/library/KNOWLEDGE-GRAPH-V1.md`
- `docs/architecture/CODEX_ADMISSION_PROTOCOL_V1.md`
- `docs/architecture/HNK_MATRIX_V0.2_ANALYTICAL_MODEL_DRAFT.md`
- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md`
- `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md`
- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md`
- `docs/product/HNK_PRACTICE_FIRST_JOURNEY_V0.md`
- `docs/lab/HNK-LIVING-GRIMOIRE-UI-V1.md`

A verificação foi focada na arquitetura editorial, sem auditoria geral nem alteração de conteúdo de domínio.

## 3. Entregas publicadas

### Arquitetura editorial
`docs/product/CODEX_HNK_GRIMOIRE_EDITORIAL_ARCHITECTURE_V0.1_DRAFT.md`

Define:
- CODEX como grimório teórico-prático no GitHub;
- camadas do conhecimento, do fundamento à prática, laboratório e governança;
- tipos editoriais: fundamento, estudo, verbete, fonte, símbolo, correspondência, método, prática, experimento, artefato, glossário e decisão;
- estrutura comum das unidades e separação entre fonte, interpretação, hipótese, inferência, decisão e cânone;
- princípios de proveniência, grafo, admissão, segurança e estados;
- método editorial de produção e critérios de qualidade;
- relação com estruturas já aprovadas, sem substituí-las.

### Template de unidade
`docs/templates/CODEX_HNK_KNOWLEDGE_UNIT_TEMPLATE_V0.1.md`

Fornece estrutura reutilizável para documentar conhecimento, fontes, contexto, relações, método/prática, revisão e histórico.

## 4. Limites

- Ambos os documentos são DRAFT V0.1; a aprovação para elaborá-los não os torna normativos.
- Não foram alterados os 7 pilares × 7 níveis, a Matriz HNK, contratos, schemas, cânone ou pesquisa de domínio.
- Não foram movidos diretórios nem migrados conteúdos existentes.
- Não foi iniciada nova pesquisa sobre tradições específicas.
- Nenhuma prática foi autorizada por este trabalho.
- Nenhum trabalho de aplicativo foi iniciado.

## 5. Próximo gate

Revisão do proprietário da arquitetura editorial V0.1 e do template. Após aprovação, recomenda-se publicar um índice de navegação do grimório e selecionar um conteúdo já existente, não temático de tradição em andamento em outro chat, para piloto editorial. A expansão deve aguardar validação do padrão.
