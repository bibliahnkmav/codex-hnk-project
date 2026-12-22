# CODEX-HNK — Mapa de Cobertura Editorial V0.1

- **Data de referência:** 2026-12-22
- **Branch consultada:** `main`
- **Produto:** grimório teórico e prático CODEX-HNK
- **Estado:** INVENTÁRIO DOCUMENTAL INICIAL — NÃO É AUDITORIA INTEGRAL DE CONTEÚDO
- **Padrão editorial:** Arquitetura Editorial V0.1 e Template V0.1, aprovados pela DEC-2026-12-22-018
- **Índice mestre:** [GRIMORIO.md](../../GRIMORIO.md)

## 1. Objetivo e método

Este mapa identifica os núcleos de conhecimento efetivamente presentes no repositório e distingue:
1. volume de arquivos;
2. existência de estruturas editoriais e metodológicas;
3. estado declarado nos próprios documentos;
4. cobertura dos 49 domínios da matriz 7 pilares × 7 níveis;
5. lacunas que exigem desenvolvimento editorial.

A conferência foi feita sobre a árvore recursiva de arquivos da branch `main`. A árvore retornou **2.987 arquivos versionados** na consulta. As contagens abaixo são por caminho e extensão, com sobreposições hierárquicas possíveis: por exemplo, `docs/library/` inclui subdiretórios contados separadamente.

**Limite essencial:** contar arquivos não valida a qualidade, integridade, atualidade, aprovação ou completude de seu conteúdo. Não foi feita leitura integral dos 2.987 arquivos.

## 2. Visão geral dos núcleos

| Núcleo | Arquivos | Markdown | JSON | Leitura editorial inicial |
|---|---:|---:|---:|---|
| `content/canon/atziluth/` | 34 | 34 | 0 | Corpus de conteúdo HNK organizado em Binah e Chokhmah na árvore observada; conferir unidade, sequência e estado individual antes de declarar cobertura. |
| `KNOWLEDGE/RELIGIOUS-STUDIES/` | 24 | 24 | 0 | Domínio com governança própria e corpus inicial de Kardecismo; não representa cobertura completa de todas as tradições previstas no plano do domínio. |
| `docs/research/yetzirah/` | 79 | 79 | 0 | Núcleo de pesquisa substancial, com inventário mestre próprio e guia HNK das 22 letras. |
| `docs/research/mandala/` | 134 | 34 | 89 | Pesquisa técnica-documental extensa; o README registra gate de fonte original ainda não superado para iniciar a calibração geométrica. |
| `docs/research/chromatic-genesis/` | 16 | 6 | 8 | Núcleo de pesquisa com documentos, dados, schema, evidências e artefatos. |
| `docs/research/m5/` | 18 | 3 | 15 | Piloto de cinco objetos, com registros e revisões versionadas; escopo documental delimitado. |
| `docs/library/circulo-cabalistico/` | 25 | 24 | 0 | Biblioteca com declaração explícita de canonização da fonte e documentação de decomposição; gates internos devem ser lidos separadamente. |
| `docs/library/` (inclui subpastas) | 60 | 59 | 0 | Biblioteca de referência com núcleos de conhecimento e documentação. |
| `docs/architecture/` | 93 | 79 | 11 | Arquitetura, contratos, protocolos e desenhos de sistemas; não deve ser confundida com conteúdo didático de domínio. |
| `docs/product/` | 7 | 7 | 0 | Direção e briefings de produto, incluindo a arquitetura editorial recém-aprovada. |
| `docs/lab/` | 3 | 3 | 0 | Registros iniciais de laboratório e conceito de grimório vivo. |
| `packages/` | 649 | 6 | 133 | Implementações, schemas e testes; infraestrutura que apoia o produto, não medida de maturidade do conhecimento. |

## 3. Núcleos com evidência documental mais clara

### 3.1 Estrutura HNK 7 × 7

A estrutura oficial declara sete pilares e sete níveis, totalizando 49 domínios. Os pilares são Espiritualidade, Magia, Ciência, Filosofia, Arte, Tecnologia e Práxis. Os níveis são Fundamento, Percepção, Linguagem, Operação, Integração, Criação e Manifestação.

Documento de referência: [HNK — 7 Pilares × 7 Níveis](../library/HNK-7-PILLARS.md).

**Estado da cobertura:** a matriz está definida; a cobertura editorial de cada uma das 49 células ainda não pode ser calculada de forma confiável pela árvore atual. Não há classificação sistemática dos arquivos por identificador P01–P07/L01–L07 nos caminhos consultados. Isso não prova ausência de conteúdo: indica ausência de indexação de cobertura por célula.

**Ação necessária:** criar um crosswalk editorial entre unidades existentes e células 7×7, permitindo múltiplos vínculos por unidade e mantendo proveniência. O crosswalk não altera identificadores nem a matriz canônica.

### 3.2 Conteúdo canônico Atziluth

Foram encontrados 34 arquivos Markdown em `content/canon/atziluth/`: 33 em Chokhmah e 1 em Binah, conforme os caminhos observados na árvore.

Essa distribuição é uma contagem estrutural, não uma avaliação de completude. O inventário posterior deverá conferir:
- sequência e identidade dos registros;
- presença de metadados e fonte;
- estado editorial e decisão de admissão;
- relações com os pilares e níveis;
- lacunas e dependências.

Não se deve inferir que a distribuição atual represente o total planejado de conteúdo canônico Atziluth.

### 3.3 Sêfer Yetzirá

O projeto possui inventário mestre específico. Esse documento declara 67 arquivos identificados por busca de caminho em sua conferência, incluindo 22 fichas do guia HNK com estado editorial declarado como aprovado. A árvore atual consultada contém 79 arquivos sob `docs/research/yetzirah/`; as contagens diferem porque o inventário usa critérios de escopo próprios e a árvore inclui arquivos adicionais/subestruturas.

Referência: [Inventário Mestre do Sêfer Yetzirá](../research/yetzirah/SEFER-YETZIRAH-MASTER-INVENTORY-001.md).

O guia das 22 letras tem documentação de padrão editorial e auditorias textual e filológica. A aprovação editorial das fichas não deve ser confundida com demonstração definitiva de toda afirmação histórica ou filológica.

### 3.4 Estudo das Tradições Espirituais

O domínio possui README aprovado e cinco documentos de governança. O corpus encontrado contém 19 arquivos sob o núcleo Kardecismo, além do README do domínio e de sua governança.

A estrutura do README prevê outras tradições e estudos comparativos, mas a árvore atual não demonstra corpus equivalente para todas elas. A pesquisa específica segue sua própria governança e não será duplicada neste mapa.

Referência: [Estudos das Tradições Espirituais](../../KNOWLEDGE/RELIGIOUS-STUDIES/README.md).

### 3.5 Círculo Cabalístico

O README declara canonização HNK da fonte e das imagens incorporadas na categoria CABALA, preservando a distinção entre conteúdo da fonte, análise e síntese HNK. O diretório contém 25 arquivos, majoritariamente documentação Markdown.

A declaração de canonização da fonte não significa que todos os censos, medições e gates técnicos descritos no diretório estejam concluídos. Cada gate mantém seu estado próprio.

Referência: [Círculo Cabalístico](../library/circulo-cabalistico/README.md).

### 3.6 Pesquisa da Mandala

O núcleo contém 134 arquivos, incluindo especificações, registros, dados e evidências. Seu README informa que o censo de fontes começa vazio porque nenhum ativo original residente no repositório passou pelo gate SOURCE_LOCK naquele workspace. Portanto, a existência de grande volume de artefatos não equivale à validação da geometria de origem.

Referência: [Workspace de Pesquisa da Mandala](../research/mandala/README.md).

### 3.7 Pesquisa M5 e Matriz HNK

O diretório contém 18 arquivos, incluindo cinco registros V0.2 e suas revisões. O piloto é documental e delimitado; seus resultados não são veredictos universais sobre tradições nem aprovação de práticas.

Referência: [Relatório do piloto documental M5](../research/m5/HNK_MATRIX_V0.2_DOCUMENTARY_PILOT_REPORT.md).

## 4. Diagnóstico de cobertura

| Dimensão | Situação observada | O que ainda falta |
|---|---|---|
| Arquitetura do produto | Definida e aprovada | Aplicar o padrão ao corpus progressivamente |
| Matriz 7×7 | 49 células definidas | Crosswalk das unidades para as células |
| Conteúdo canônico | Há corpus Atziluth identificável | Inventário editorial por unidade e lacunas |
| Estudos de domínio | Há núcleos com profundidades diferentes | Mapear escopo previsto versus conteúdo existente |
| Fontes e proveniência | Protocolos e registros existem em vários núcleos | Medir preenchimento real por unidade |
| Métodos e práticas | Há contratos, catálogo e desenhos | Inventariar conteúdos concretos e seus níveis LISTED/PREVIEWABLE/EXECUTABLE sem inferir autorização |
| Símbolos e correspondências | Biblioteca e registros especializados existem | Relacionar unidades às fontes e estados de aresta do Knowledge Graph |
| Laboratório | Há artefatos e pesquisas relevantes | Consolidar entradas editoriais e estados por experimento |
| Navegação | Índice Mestre publicado | Acrescentar links granulares conforme os mapas por domínio amadureçam |

## 5. Inventários de conhecimento e Crosswalk V0.3

O [Inventário Atziluth V0.1](ATZILUTH_34_UNIT_EDITORIAL_INVENTORY_V0.1.md) cataloga 34 unidades. O [Inventário Editorial das 22 Letras HNK V0.1](HNK_22_LETTERS_EDITORIAL_INVENTORY_V0.1.md) cataloga 3 Mães, 7 Duplas e 12 Simples. O [Crosswalk Editorial 7×7 V0.3](CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.3.md) reúne 63 unidades, preservando versões anteriores.

## 5.1 Inventário granular Atziluth e Crosswalk V0.2

O [Inventário Editorial Granular Atziluth V0.1](ATZILUTH_34_UNIT_EDITORIAL_INVENTORY_V0.1.md) cataloga individualmente os 34 arquivos (33 Chokmah e 1 Binah), com proveniência, resumo, classificação e limites. O [Crosswalk Editorial 7×7 V0.2](CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.2.md) preserva a V0.1 e amplia o mapeamento para 41 unidades e 13 células com associação documentada. O Dia 074 permanece com ausência de front matter/status machine-readable registrada explicitamente.

## 6. Crosswalk Editorial 7×7 — primeira rodada publicada

O [Crosswalk Editorial 7×7 V0.1](CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.1.md) e seu [registro estruturado JSON](CODEX_HNK_EDITORIAL_CROSSWALK_7X7_V0.1.json) representam as 49 células oficiais. A primeira rodada associou 11 unidades diretamente inspecionadas a 6 células; 43 células permanecem UNMAPPED. Isso não significa ausência de conteúdo, mas ausência de associação demonstrada nesta rodada. A classificação não altera cânone, admissão ou autorização de práticas.

## 7. Lacunas prioritárias

### Prioridade 1 — Crosswalk editorial 7×7

Criar um registro de cobertura que associe cada unidade a uma ou mais células da matriz, com:
- ID da unidade e caminho;
- pilar e nível;
- tipo editorial;
- estado editorial declarado;
- proveniência disponível;
- decisão de admissão, quando existir;
- data/commit de referência;
- lacunas conhecidas.

Células sem unidade identificada devem ser marcadas como `NOT_MAPPED`, não como vazias ou inexistentes.

### Prioridade 2 — Inventário de unidades Atziluth

Catalogar as 34 unidades por identidade, metadados, fonte, estado e relações. Não modificar conteúdo ou ordem canônica durante o inventário.

### Prioridade 3 — Catálogo de métodos e práticas existentes

Separar documentos de desenho/contrato de práticas concretas. Para cada prática, registrar fonte, fundamento, risco, consentimento, pré-requisitos, revisão e nível de admissão efetivamente demonstrado. Ausência de evidência bloqueia avanço de nível.

### Prioridade 4 — Índices locais dos núcleos de pesquisa

Priorizar os núcleos de maior densidade documental — Sêfer Yetzirá, Mandala, Círculo Cabalístico, Gênese Cromática e M5 — para que o leitor encontre corpus, fontes, relatórios, decisões e pendências sem percorrer diretórios extensos.

### Prioridade 5 — Unidades editoriais no padrão aprovado

Selecionar um conteúdo existente, com fontes e escopo delimitados, para piloto de aplicação do template V0.1. O piloto deve preservar a unidade original, registrar adaptação editorial e não alterar seu estado canônico.

## 8. O que este mapa não afirma

- Não afirma que os 2.987 arquivos sejam unidades de conhecimento.
- Não afirma que toda a matriz 7×7 esteja preenchida ou vazia.
- Não atribui percentuais de conclusão sem critérios e mapeamento.
- Não declara que todos os documentos em diretórios chamados `canon` tenham o mesmo estado de admissão ou liberação.
- Não transforma pesquisa, hipótese, fonte, artefato técnico ou implementação em doutrina HNK.
- Não autoriza práticas, migrações em massa, alteração de contratos ou edição de projetos-fonte independentes.

## 9. Próxima execução recomendada

Começar pelo **Crosswalk Editorial 7×7**, usando os arquivos existentes como base e não como pretexto para reestruturar o repositório. A primeira entrega deve classificar apenas unidades com identidade e contexto suficientes; casos ambíguos permanecem `UNMAPPED` ou `AWAITING_REVIEW`.

Depois, fazer o inventário granular de Atziluth e do catálogo de práticas. Essa sequência transforma o mapa de cobertura em instrumento de produção editorial e priorização do grimório.

---

**Conclusão:** o CODEX-HNK já possui um corpo documental significativo e núcleos de pesquisa profundos, mas a maturidade está distribuída de maneira desigual. O próximo salto não é aumentar o número bruto de arquivos: é tornar cada unidade localizável, contextualizada, ligada à matriz, rastreável e editorialmente legível.
