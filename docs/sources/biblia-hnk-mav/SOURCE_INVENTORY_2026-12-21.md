# Inventário de fonte — Bíblia HNK-MAV para integração modular no CODEX-HNK

- **Data da captura:** 2026-12-21
- **Repositório-fonte:** `bibliahnkmav/biblia-hnk-mav`
- **Branch:** `main`
- **Commit consultado:** `29c8ed7e97a867b9de629f0c161ffe212577a059`
- **Árvore consultada:** `29c8ed7e97a867b9de629f0c161ffe212577a059`
- **Status:** INVENTÁRIO INICIAL; classificação de conteúdo e seleção de importação em andamento.
- **Regra:** somente leitura no repositório-fonte.

## 1. Escopo observado

A árvore recursiva consultada contém **160 caminhos**, sendo **135 arquivos (blobs)** e **25 diretórios**. O inventário identifica, entre outros, os seguintes agrupamentos:

| Área de origem | Materiais identificados | Uso potencial no CODEX-HNK |
|---|---|---|
| `00_GOVERNANCA/` | Banco Mestre, decisões, princípios editoriais, plano mestre, políticas de status/versões, proveniência e pacote de orientação GPT | Referência de governança de fonte externa, autoria, aprovação, versionamento e proveniência |
| `01_BANCO_MESTRE/` | Textos aprovados e históricos de Salmos 23 e 91, notas de consolidação e auditorias | Corpus de referência textual, com status editorial e fonte preservados |
| `02_ESTUDOS/` | Especificação TE/TD/FE, protocolo de produção, checklist e templates TE, TD, FE e FE-NA | Modelo metodológico para representar estudos e seus vínculos de dependência |
| `04_FONTES_E_PESQUISA/` | Inventários, auditorias, transcrições, fontes originais, documentos reconciliados, minutas e modelos históricos | Proveniência documental, evidência de pesquisa, rastreabilidade e histórico editorial |
| `05_BANCO_MESTRE/` | Esquema conceitual e documentação do modelo de dados | Referência para metadados, identidade de conteúdo e organização de corpus |
| `docs/pesquisa/A_GRACA_SALVADORA/` | Pesquisa lexical e contextual em hebraico, aramaico e grego, matrizes, inventários e auditorias | Referência de pesquisa linguística e bíblica, sujeita à verificação de fontes, status e escopo |

## 2. Amostras de documentos examinados diretamente

- `00_GOVERNANCA/PRINCIPIOS_EDITORIAIS_CONSOLIDADOS.md` — declara-se documento derivado de diretrizes do Banco Mestre; reforça fidelidade ao significado, explicação sem empobrecimento, linguagem brasileira contemporânea e necessidade de aprovação individual.
  - Blob SHA: `f8d021854f34349544d8d08f9b065e8df399add0`
- `02_ESTUDOS/ESPECIFICACAO_OPERACIONAL_TE_TD_FE.md` — especificação operacional aprovada em 2026-12-20; define TE → TD → FE oficial, com FE-NA opcional e estados de produção independentes.
  - Blob SHA: `435d3e128aff17f148a4536379ec3f35747c2d1a`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_23/TEXTO_HNK_MAV_APROVADO.md` — texto do Salmo 23 identificado como aprovado.
  - Blob SHA: `c9b1b769083ae90c1beec254459ab00751ac59f0`
- `01_BANCO_MESTRE/passagens/SALMOS/SALMO_91/TEXTO_HNK_MAV_APROVADO.md` — texto integral do Salmo 91, com aprovação editorial individual registrada para os versículos 1–16.
  - Blob SHA: `5ec89ff30fd5d288e4cf16f987e370c938ac3e6c`

A leitura desses documentos não equivale à revisão integral dos 135 arquivos nem autoriza inferir que todos os demais conteúdos estejam aprovados.

## 3. Classificação preliminar obrigatória

Cada arquivo será classificado, no mínimo, em uma das categorias:
- **Normativo aprovado:** decisão ou especificação com aprovação explícita identificável.
- **Texto canônico aprovado:** texto bíblico com status de aprovação individual documentado.
- **Pesquisa/estudo:** material investigativo; não equivale a cânone ou estudo oficial concluído.
- **Histórico/proveniência:** registro preservado para rastreabilidade, não instrução atual automática.
- **Minuta/em revisão:** não aprovado; não incorporar como regra ou conteúdo final.
- **Fonte externa/terceiros:** exige avaliação de direitos, edição e atribuição.
- **Desenvolvimento/pendente:** estado incompleto ou não confirmado.

## 4. Primeiros candidatos a mapeamento modular

1. Governança e proveniência de fontes externas — usar princípios de rastreabilidade, sem transferir autoridade editorial para o CODEX.
2. Metodologia de estudos TE/TD/FE — mapear como metodologia externa documentada, preservando a sequência e os estados da fonte.
3. Corpus de textos bíblicos aprovados — registrar identidade e referência dos textos aprovados sem alterar sua redação.
4. Pesquisa lexical e contextual — mapear por unidade temática, com referências a documentos e estados de validação.
5. Histórico e auditorias — preservar como histórico, sem tratar conteúdo exploratório como decisão vigente.

## 5. Pendências antes da cópia/adaptação

- Examinar os 135 arquivos e registrar classificação, status, blob SHA e relevância.
- Conferir README, CHANGELOG, políticas de direitos e arquivos de contribuição do repositório-fonte.
- Confirmar direitos/licenças de materiais de terceiros e traduções citadas antes de reproduzir trechos extensos.
- Distinguir textos HNK-MAV próprios de fontes bíblicas, traduções, citações e material de terceiros.
- Identificar os materiais necessários ao CODEX sem duplicar todo o Banco Mestre.
- Definir destino modular e política de atualização por comparação de commits.

## 6. Regra de atualização

Este inventário é uma fotografia da branch `main` no commit indicado. Qualquer sincronização futura deverá registrar novo commit SHA, comparar alterações e classificar cada mudança. Nenhuma atualização automática do conteúdo copiado é permitida.
