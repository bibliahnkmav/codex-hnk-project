# CODEX-HNK — Arquitetura Editorial do Grimório Teórico e Prático V0.1

- **Identificador:** CODEX-PRODUCT-EDITORIAL-001
- **Versão:** 0.1
- **Estado:** APPROVED — padrão editorial aprovado pela DEC-2026-12-22-018
- **Produto:** CODEX-HNK
- **Repositório de autoridade:** `bibliahnkmav/codex-hnk-project`
- **Natureza:** arquitetura editorial do produto; não é especificação de aplicativo nem aprovação de conteúdo de domínio.

## 1. Definição do produto

O **CODEX-HNK é um grimório teórico e prático**: um corpo vivo, versionado e navegável de conhecimento, métodos, práticas, sistemas, símbolos, fontes, relações e artefatos pertencentes ao universo HNK.

O grimório deve permitir que uma pessoa:
1. compreenda os fundamentos e a linguagem do HNK;
2. estude conceitos, sistemas e tradições em profundidade;
3. consulte fontes e identifique a origem de cada afirmação;
4. navegue entre conceitos, símbolos, sistemas e relações documentadas;
5. aprenda métodos e procedimentos;
6. encontre práticas com instruções, limites e critérios de segurança;
7. registre experimentos e criações sem confundir hipótese com conhecimento validado;
8. acompanhe decisões, versões e mudanças editoriais.

O repositório GitHub é o próprio corpo documental do produto e sua fonte de verdade. Um aplicativo poderá facilitar a navegação no futuro, mas não é necessário para ler, estudar, verificar ou manter o CODEX.

## 2. Fronteiras do produto

### 2.1 O que pertence ao CODEX-HNK

- Fundamentos, princípios, ontologia declarada e vocabulário HNK.
- Estrutura dos pilares, domínios e níveis.
- Biblioteca de fontes e documentos.
- Conhecimento organizado em verbetes e estudos.
- Sistemas, escolas, tradições e modelos, preservados em seus contextos.
- Símbolos, glifos, linguagens e correspondências com proveniência.
- Métodos, técnicas, procedimentos e práticas.
- Laboratório de pesquisa, observação, experimentação e criação.
- Artefatos e projetos derivados do conhecimento.
- Grafo de relações, decisões, governança e histórico.

### 2.2 O que não deve ser confundido com o produto

- **Aplicativo:** interface futura que consome o repositório.
- **Runtime:** mecanismo que eventualmente executa uma prática ou experiência.
- **Fonte:** material consultado; não se torna automaticamente conhecimento HNK aprovado.
- **Pesquisa:** investigação em andamento; não equivale a conclusão.
- **Candidato HNK:** proposta aguardando decisão; não equivale a cânone.
- **Prática documentada:** instrução registrada; não significa autorização automática para execução.
- **Resultado alegado:** não é resultado verificado sem evidência adequada.

## 3. Princípios editoriais

1. **GitHub-first:** todo conteúdo essencial deve ser acessível diretamente no repositório, em formatos legíveis e versionados.
2. **Teoria e prática conectadas:** toda prática deve apontar para fundamentos, conceitos, fontes e métodos que a sustentam; a teoria deve indicar aplicações quando elas existirem.
3. **Proveniência visível:** afirmações relevantes devem apontar para fonte, autor, edição, localização ou para a decisão/inferência HNK que as originou.
4. **Separação de camadas:** fonte, descrição, doutrina atribuída, interpretação, hipótese, inferência HNK, decisão e cânone são camadas distintas.
5. **Fidelidade contextual:** termos, símbolos e práticas são apresentados em seu próprio contexto; semelhança não prova identidade, influência ou equivalência.
6. **Incerteza explícita:** lacunas, conflitos e estados desconhecidos são registrados, nunca preenchidos silenciosamente.
7. **Não promoção automática:** inclusão na biblioteca, repetição, popularidade, estética ou correspondência numérica não aprovam conteúdo como cânone HNK.
8. **Prática responsável:** instruções incluem finalidade, pré-requisitos, limites, riscos, consentimento quando aplicável, interrupção e estado de autorização.
9. **Histórico preservado:** correções e substituições devem deixar trilha; não apagar decisões ou versões relevantes.
10. **Leitura em camadas:** oferecer entrada clara sem remover a profundidade, as ressalvas ou o fundamento documental.

## 4. Arquitetura do conhecimento

O grimório organiza seu conteúdo em camadas relacionadas, mas não intercambiáveis.

| Camada | Pergunta que responde | Conteúdos típicos |
|---|---|---|
| L0 — Fundamentos HNK | Quais são as premissas e regras internas do HNK? | princípios, ontologia declarada, constituição, vocabulário |
| L1 — Estrutura | Como o conhecimento HNK se organiza? | pilares, domínios, níveis, sistemas de navegação |
| L2 — Biblioteca e fontes | De onde vêm os materiais? | obras, manuscritos, documentos, autores, arquivos |
| L3 — Conhecimento | O que cada fonte, autor ou sistema afirma? | estudos, verbetes, doutrinas atribuídas, conceitos |
| L4 — Análise e relações | Como os elementos se relacionam e o que pode ser concluído? | comparação, matriz, grafo, proveniência, conflitos |
| L5 — Métodos | Como investigar, compreender ou executar uma operação? | métodos de estudo, protocolos, técnicas |
| L6 — Práticas | Como aplicar um método ou realizar uma prática autorizada? | instruções, exercícios, procedimentos e cuidados |
| L7 — Laboratório e criação | Como testar, adaptar ou criar algo novo? | hipóteses, experimentos, protótipos, artefatos |
| L8 — Governança e memória | Quem decidiu, quando e com quais limites? | decisões, revisão, versões, aprovação e histórico |

As camadas não formam uma escala de verdade ou valor. Um item pode relacionar-se com várias camadas, mantendo sua identidade e seu estado.

## 5. Organização estrutural e navegação

### 5.1 Pilares e domínios

A estrutura HNK de 7 pilares × 7 níveis (49 domínios) é uma coordenada estrutural aprovada e deve ser preservada conforme `docs/library/HNK-7-PILLARS.md` e a reconciliação canônica da matriz 7×7.

A matriz é uma estrutura de localização e organização, não uma licença para criar equivalências. Um item pode relacionar-se a mais de uma célula quando houver justificativa explícita. A atribuição deve indicar se é declaração da fonte, classificação editorial ou inferência HNK.

Não renomear, renumerar ou redefinir células por meio deste documento. Mudanças na matriz dependem do processo próprio de governança.

### 5.2 Tipos de unidade editorial

O grimório não deve reduzir todo conhecimento a um único tipo de página. Cada unidade recebe um tipo principal e pode referenciar outros tipos.

| Tipo | Função |
|---|---|
| FUNDAMENTO | Princípio ou premissa interna do HNK |
| ESTUDO | Exposição organizada de um tema, sistema ou questão |
| VERBETE | Unidade concisa de consulta sobre um conceito ou termo |
| FONTE | Registro bibliográfico/documental e sua avaliação |
| SÍMBOLO | Registro de símbolo, glifo, sinal ou representação |
| CORRESPONDÊNCIA | Relação atribuída entre elementos, sempre contextualizada e versionada |
| MÉTODO | Caminho estruturado para investigar, compreender ou agir |
| PRÁTICA | Procedimento destinado à aplicação, com instruções e limites |
| EXPERIMENTO | Investigação planejada com pergunta, método, observações e limitações |
| ARTEFATO | Resultado criado, produzido ou compilado, com autoria e proveniência |
| GLOSSÁRIO | Vocabulário controlado e termos relacionados |
| DECISÃO | Registro de decisão humana e seu alcance |

Uma página pode reunir estudo e verbetes relacionados, mas deve manter IDs, fontes e estados distinguíveis quando os objetos forem diferentes.

## 6. Estrutura editorial de uma unidade de conhecimento

Cada unidade deve conter apenas as seções pertinentes ao seu tipo. O template de referência está em `docs/templates/CODEX_HNK_KNOWLEDGE_UNIT_TEMPLATE_V0.1.md`.

### 6.1 Identificação e orientação

- ID estável e título claro.
- Tipo editorial, pilar/domínio quando aplicável.
- Versão, estado editorial, responsável e data.
- Resumo que declare o objeto e seu escopo.
- Pré-requisitos e ligações para leitura anterior, quando existirem.

### 6.2 Corpo de conhecimento

- Definição ou descrição do objeto.
- Contexto histórico, cultural, linguístico e autoral, quando pertinente.
- Estrutura, componentes e funcionamento declarado.
- Vocabulário original e termos correlatos.
- Fontes e localizações que sustentam cada afirmação relevante.
- Divergências, controvérsias, lacunas e limites.
- Relações com outras unidades, sem equivalência presumida.

### 6.3 Camadas de interpretação

Quando aplicável, identificar explicitamente:
- **Fonte declara:** o que está efetivamente registrado na fonte.
- **Contexto documentado:** dados históricos e contextuais sustentados.
- **Interpretação atribuída:** leitura proposta por autor, escola, comunidade ou pesquisador.
- **Análise CODEX:** análise editorial fundamentada e identificada.
- **Hipótese/candidato HNK:** proposta ainda não aprovada.
- **Decisão HNK:** deliberação explícita e seu alcance.
- **Cânone HNK:** conteúdo formalmente aprovado como cânone, com referência decisória.

Não utilizar a voz institucional do CODEX para transformar uma afirmação de fonte em fato universal.

### 6.4 Aplicação e prática

Quando houver aplicação, apresentar:
- finalidade e resultado pretendido, sem promessas não demonstradas;
- fundamento teórico e método associado;
- público/contexto e pré-requisitos;
- materiais e preparação, se necessários;
- sequência clara e numerada;
- alternativas, adaptações e limites;
- sinais para pausar ou interromper;
- riscos previsíveis, cuidados e contraindicações conhecidas;
- consentimento, privacidade e direitos de terceiros, quando aplicáveis;
- orientação de encerramento e registro;
- estado de revisão e autorização.

A ausência de risco conhecido não deve ser descrita como prova de ausência de risco. Práticas de alto risco, práticas que envolvam terceiros ou que possam afetar saúde, segurança, patrimônio ou direitos exigem revisão específica e não podem ser liberadas por mera publicação documental.

## 7. Modos de leitura do grimório

A mesma unidade pode oferecer três profundidades editoriais, sem criar três verdades diferentes:

1. **Orientação:** apresenta rapidamente o tema, sua finalidade, contexto e caminhos de aprofundamento.
2. **Estudo aprofundado:** desenvolve fontes, linguagem, contexto, análise, divergências e relações.
3. **Aplicação prática:** apresenta método ou prática com pré-requisitos, instruções, limites e critérios de interrupção.

O modo prático não substitui o estudo aprofundado. Quando a prática depender de fundamento ainda não consolidado, deve indicar a lacuna e limitar seu estado de admissão.

## 8. Grafo de conhecimento

O grafo conecta unidades, não as funde. Cada relação deve registrar:
- origem e destino identificáveis;
- tipo de relação;
- fonte e localização ou justificativa da inferência;
- tradição/domínio e contexto;
- estado da relação (`SOURCE_ASSERTED`, `HNK_CANDIDATE`, `HNK_APPROVED` ou `UNRESOLVED`, conforme contrato vigente);
- responsável e versão.

Arestas `SOURCE_ASSERTED` preservam o que uma fonte afirma. Arestas `HNK_APPROVED` exigem decisão explícita. Não gerar ligações apenas por semelhança de nomes, formas, números, cores, funções aparentes ou estética.

## 9. Método editorial de produção

Toda nova unidade segue o fluxo proporcional abaixo:

1. **Delimitar:** definir objeto, pergunta, tipo editorial e escopo.
2. **Localizar:** identificar fontes e materiais de origem.
3. **Registrar:** criar IDs e registrar proveniência antes de interpretar.
4. **Descrever:** apresentar fielmente o conteúdo e o contexto.
5. **Analisar:** separar interpretação, inferência, hipótese e evidência.
6. **Relacionar:** propor relações justificadas e registrar conflitos.
7. **Aplicar, se pertinente:** elaborar método/prática com segurança e limites.
8. **Revisar:** conferir fontes, linguagem, coerência e estado de admissão.
9. **Decidir:** encaminhar para aprovação humana quando houver promoção a conteúdo normativo ou cânone.
10. **Publicar:** registrar versão, decisão e histórico no GitHub.

Nem toda unidade exige experimento, prática ou decisão canônica. O fluxo deve ser proporcional ao tipo e ao risco do conteúdo.

## 10. Estados editoriais e de admissão

Estados editoriais e decisões de admissão são dimensões separadas. O documento deve indicar seu estado editorial real, enquanto a admissão segue os contratos vigentes.

Estados editoriais sugeridos para este modelo:
- `DRAFT` — redação em desenvolvimento.
- `IN_REVIEW` — submetido a revisão.
- `APPROVED` — aprovado no escopo editorial declarado.
- `SUPERSEDED` — substituído por versão/documento identificado.
- `ARCHIVED` — mantido para histórico, sem uso corrente.

Decisões de admissão permanecem conforme o CODEX Admission Protocol: `CORE`, `REFERENCE`, `CANDIDATE`, `RESEARCH_ONLY` ou `EXCLUDE_OPERATIONALLY`. O estado `APPROVED` de uma página não significa automaticamente `HNK_CANON`, nem autoriza execução de prática.

Para práticas, a classificação `LISTED`, `PREVIEWABLE` e `EXECUTABLE` segue o contrato do Practice Catalog. Não duplicar ou redefinir esses níveis aqui.

## 11. Organização documental no GitHub

A estrutura deve ser clara, estável e orientada ao conteúdo. O mapa abaixo é uma referência de organização, não uma ordem para mover diretórios existentes:

```text
CODEX-HNK/
├── README.md
├── foundations/                 # fundamentos e princípios HNK
├── content/
│   ├── canon/                   # conteúdo HNK formalmente aprovado
│   ├── studies/                 # estudos e verbetes
│   ├── methods/                 # métodos documentados
│   ├── practices/               # práticas e instruções governadas
│   ├── symbols/                 # símbolos e registros visuais
│   └── artifacts/               # artefatos e criações
├── KNOWLEDGE/                   # domínios de pesquisa preservados
├── sources/                     # registros e manifests de fontes
├── docs/
│   ├── product/                 # definição do produto e arquitetura editorial
│   ├── templates/               # modelos editoriais
│   ├── architecture/            # contratos e arquitetura do sistema
│   ├── governance/              # decisões e histórico
│   └── research/                # relatórios e pesquisas transversais
├── library/                     # biblioteca e grafo, conforme estrutura vigente
└── packages/                    # validadores e ferramentas de domínio
```

Não mover, renomear ou duplicar conteúdo existente apenas para coincidir com este mapa. Primeiro identificar a autoridade atual, os links e os consumidores; propor migração separada quando houver benefício real.

## 12. Critérios de qualidade do grimório

Uma unidade está editorialmente pronta para revisão quando:
- seu objeto e escopo são claros;
- a fonte ou origem está identificada, ou a lacuna é declarada;
- afirmações, interpretações e hipóteses estão separadas;
- termos relevantes são definidos;
- relações têm justificativa e proveniência;
- divergências e limites não foram ocultados;
- instruções práticas, quando houver, são completas e proporcionais ao risco;
- o estado editorial e a decisão de admissão não se contradizem;
- o documento pode ser compreendido diretamente no GitHub;
- mudanças relevantes deixam histórico rastreável.

A qualidade editorial não é medida pelo volume de páginas, quantidade de relações ou aparência visual.

## 13. Relação com documentos existentes

Este documento organiza, mas não substitui:
- `docs/architecture/HNK_SYSTEM_HIERARCHY_V1.md` — hierarquia HNK.
- `docs/library/HNK-7-PILLARS.md` e `docs/library/HNK-7X7-CANON-RECONCILIATION.md` — matriz estrutural.
- `docs/architecture/CODEX_ADMISSION_PROTOCOL_V1.md` — admissão e Human Gate.
- `docs/library/KNOWLEDGE-GRAPH-V1.md` — nós, arestas e proveniência.
- `docs/architecture/HNK_MATRIX_V0.2_ANALYTICAL_MODEL_DRAFT.md` — classificação analítica.
- `docs/architecture/HNK_PRACTICE_CATALOG_ADMISSION_DESIGN_V1_2026-12-20.md` e `docs/architecture/HNK_PRACTICE_CONTENT_CATALOG_CONTRACT_V0.md` — admissão de práticas.
- `docs/product/HNK_PRACTICE_PRODUCT_BRIEF_V0.md` — recorte de produto da experiência pessoal de prática.
- `docs/lab/HNK-LIVING-GRIMOIRE-UI-V1.md` — direção visual futura, não autoridade editorial.

Em caso de conflito, prevalecem as decisões e contratos aprovados em seus respectivos escopos. Este V0.1 é uma proposta de arquitetura editorial e não altera retroativamente documentos normativos.

## 14. Próximas entregas editoriais

Após revisão e aprovação desta arquitetura, a sequência recomendada é:
1. aprovar o template de unidade de conhecimento;
2. publicar um índice de navegação do grimório com links para as estruturas já existentes;
3. consolidar o catálogo de tipos de conteúdo e seus estados, sem duplicar schemas vigentes;
4. selecionar uma unidade já existente para piloto editorial, sem iniciar pesquisa de uma tradição que esteja sendo tratada em outro fluxo;
5. avaliar o piloto e ajustar o padrão antes de escalar a produção.

**Resultado esperado:** o CODEX-HNK passa a ter um padrão editorial coerente para ser estudado e utilizado como grimório diretamente pelo GitHub, independentemente de qualquer aplicativo.
