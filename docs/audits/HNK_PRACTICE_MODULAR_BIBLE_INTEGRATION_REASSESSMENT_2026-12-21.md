# Reavaliação técnica do HNK Practice após a decisão de integração modular — 2026-12-21

- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Base de revisão documental/código:** branch `main`, snapshot anterior ao ajuste de validação.
- **Escopo:** Product Brief, First Journey, contrato de catálogo, design de admissão, fronteira runtime, preflight, tipos/validação/admission, Portal e dados do catálogo.
- **Status:** revisão documental executada; correção de um resíduo de schema aplicada; CI acionada, resultado pendente no momento da redação.

## 1. Produto e jornada — estado atual

O Product Brief e a First Journey permanecem drafts genéricos para revisão de produto. Mantêm “Espiritualidade cristã” como uma área de prática distinta, mas não especificam um módulo de estudo bíblico HNK-MAV nem integram textos, estudos ou os modelos TE/TD/FE.

A First Journey preserva separação de fontes e tradições, sem mistura automática. O Product Brief exige distinção entre fonte canônica, estudo, interpretação, reflexão e aplicação, além de proveniência e limites de cuidado.

**Avaliação:** não há contradição com DEC-007; os documentos são genéricos e não proíbem integração modular. Contudo, ainda não especificam como a Bíblia HNK-MAV entrará no produto. Não acrescentar automaticamente a opção “Estudo bíblico HNK-MAV” antes da decisão de domínio/produto da Tarefa 8.

## 2. Contrato de catálogo e design de admissão

O contrato atual afirma expressamente que:
- a Bíblia HNK-MAV permanece independente e somente leitura para o CODEX;
- o catálogo pode referenciar e admitir materiais HNK-MAV como fontes externas modulares;
- a referência não transfere autoridade editorial nem copia/aprova automaticamente conteúdo;
- cada fonte exige repo/path/commit/blob, versão, status, evidência de aprovação, escopo de direitos e linhagem derivada;
- admissão é fail-closed: LISTED, PREVIEWABLE e EXECUTABLE têm requisitos distintos.

O design de admissão mantém as mesmas salvaguardas e afirma que o schema 3.0.0 ainda não implementa domínio específico de estudo bíblico nem dependências TE/TD/FE.

**Avaliação:** a documentação está alinhada à DEC-007. A ausência de domínio dedicado e de relação TE → TD → FE no schema é lacuna conhecida, não bug de integração; deve ser avaliada com versionamento e migração na Tarefa 4 e especificação de produto na Tarefa 8.

## 3. Portal e catálogo de dados

A rota Portal mantém cinco domínios:
- KARDECIST_STUDY;
- REFLECTION;
- INTELLECTUAL_DEVELOPMENT;
- PROFESSIONAL_DEVELOPMENT;
- HNK_CREATION.

Não há domínio bíblico dedicado no Portal atual. O módulo `catalog-data.ts` tem catálogo deliberadamente vazio. A interface exibe somente metadados válidos e informa que preview/execução exigem validações independentes de fonte, aprovação, direitos, segurança e renderização.

**Avaliação:** nenhuma prática bíblica está atualmente listada ou executável. O Portal não deve anunciar disponibilidade de estudo HNK-MAV até que produto, schema, direitos e conteúdo sejam aprovados.

## 4. Código do catálogo — achado e correção

A interface `PracticeCatalogEntry` em `packages/practice-catalog/src/types.ts` usa schema 3.0.0 e não declara mais `study_models`. Entretanto, a lista de chaves aceitas em `validation.ts` ainda continha o campo legado `study_models`. Isso permitia que o validador aceitasse silenciosamente um campo não tipado e sem validação, remanescente da arquitetura TE/TD/FE removida no schema 3.0.0.

A correção foi aplicada:
- removido `study_models` da lista de chaves aceitas em `packages/practice-catalog/src/validation.ts`;
- acrescentado teste que confirma rejeição do campo legado em `packages/practice-catalog/test/catalog.test.mjs`.

Commits:
- correção: `c3bb2f04223750c3fa670f35f77f2f90954c3688`;
- teste: `64ce3e875d1b3229770887be99f5c2723551faf6`.

O schema continua 3.0.0; não foi alterada a estrutura pública, apenas corrigida a validação para coincidir com o tipo atual.

## 5. Salvaguardas técnicas preservadas

- `ImmutableSourceRef` suporta origem externa com repositório, caminho, commit, blob SHA, content ID/version, tipo, status, aprovação e linhagem derivada.
- `RightsDecisionRef` registra status, evidência, usos permitidos e escopo.
- A admissão exige fonte imutável, direitos explícitos, aprovação editorial verificada, runtime imutável, cobertura de renderer e revisão de segurança/privacidade.
- A listagem de metadados não autoriza exibir texto-fonte nem executar prática.
- Conteúdo privado não pode entrar no catálogo.
- O runtime existente permanece responsável pela execução; não foi criado segundo runtime.
- O repositório-fonte Bíblia HNK-MAV continua somente leitura.

## 6. Decisões que ficam para etapas posteriores

1. **Tarefa 4 — contratos/schema:** decidir se o domínio bíblico será representado como novo PracticeDomain, subdomínio ou tipo de conteúdo separado; definir a relação explícita TE → TD → FE oficial e FE-NA contextual; avaliar migração e consumidores.
2. **Tarefa 8 — produto/Portal:** decidir se “Estudo bíblico HNK-MAV” será caminho próprio dentro/ao lado de “Espiritualidade cristã”, quais conteúdos serão apresentados e como diferenciar texto bíblico, estudo e aplicação.
3. **Direitos:** documentar autorização de reprodução por componente e licenças de terceiros antes de copiar conteúdo.
4. **Conteúdo:** só criar registro quando o estado real do texto/estudo e sua aprovação individual forem verificados na fonte.

## 7. Evidência CI

Após os commits de correção e teste, foram identificados dois workflows acionados por push:
- HNK Practice catalog validation — run `50815082541`;
- Day 001 Web E2E — run `50815081103`.

Resultados finais consultados: **HNK Practice catalog validation run 50815082541 — SUCCESS**; todos os passos passaram, incluindo instalação da closure, compilação do renderer, typecheck do catálogo, testes unitários e typecheck da rota Portal. **Day 001 Web E2E run 50815081103 — FAILURE** na etapa `pnpm install --frozen-lockfile`, com `ERR_PNPM_NO_LOCKFILE`; build, instalação do Playwright/Chromium e E2E foram ignorados. O arquivo `pnpm-lock.yaml` está versionado no commit, portanto a mensagem do runner não deve ser interpretada como prova de ausência do arquivo no repositório; a causa exata permanece pendente de investigação.

## 8. Conclusão

A documentação de catálogo e admissão já foi corrigida para permitir integração modular sem transferência de autoridade. Product Brief e First Journey permanecem genéricos e drafts; o Portal e o catálogo não contêm entradas bíblicas; o schema não implementa ainda o domínio e a cadeia TE/TD/FE. Foi identificado e corrigido um resíduo de validação que aceitava `study_models` após sua remoção do tipo.

A Tarefa 1 continua EM ANDAMENTO: falta o resultado dos workflows, a varredura integral de conteúdo dos blobs do CODEX, a revisão dos documentos gerais atualizados e a decisão final de escopo/contrato para fechar a fronteira modular. Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
