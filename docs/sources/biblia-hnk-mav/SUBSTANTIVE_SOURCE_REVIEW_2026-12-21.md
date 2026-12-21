# Auditoria substantiva inicial da fonte Bíblia HNK-MAV — 2026-12-21

- **Repositório-fonte:** `bibliahnkmav/biblia-hnk-mav` (consulta somente leitura).
- **Referência de snapshot registrada no inventário:** `caa686a29247df96aa75c6d23ce148cb0e64698d`.
- **Repositório de destino:** `bibliahnkmav/codex-hnk-project`.
- **Base CODEX antes deste registro:** `24cc1875f51a5d8f1b4b5ce581e8cf0ec2375176`.
- **Escopo desta rodada:** leitura substantiva das normas editoriais centrais, decisões DEC-003 a DEC-006, especificação e templates TE/TD/FE/FE-NA, estado documental e textos aprovados dos Salmos 23 e 91, além de README/CONTRIBUTING.
- **Limite:** não representa leitura integral dos 135 arquivos. Não houve alteração no repositório-fonte.

## 1. Resultado executivo

A Bíblia HNK-MAV contém um conjunto coerente de regras editoriais que pode informar módulos do CODEX sem transferir autoridade editorial do repositório-fonte. A integração apropriada neste estágio é de **referência governada, contratos metodológicos e metadados de proveniência**. A incorporação integral dos textos bíblicos ou estudos não está autorizada por esta auditoria e permanece condicionada à verificação de direitos por componente e à decisão de produto/catalogação no CODEX.

A leitura confirma uma distinção crítica: **texto bíblico aprovado não significa estudo aprovado**. Os Salmos 23 e 91 têm texto bíblico aprovado, mas seus modelos TE, TD e FE oficiais permanecem NÃO_INICIADOS. O estudo histórico do Salmo 91 e o material exploratório do Salmo 23 não podem ser promovidos automaticamente a TE.

## 2. Normas e decisões substantivamente verificadas

### 2.1 Princípios editoriais consolidados

O documento `00_GOVERNANCA/PRINCIPIOS_EDITORIAIS_CONSOLIDADOS.md` declara-se uma extração derivada do Banco Mestre, não substitui o PDD controlado e não aprova conteúdos individuais. Seus princípios materiais incluem:

- fidelidade à mensagem, intenção, contexto e sentido espiritual; não acrescentar doutrinas, promessas ou garantias sem fundamento textual;
- “Não simplificar eliminando. Simplificar explicando.”;
- preservar imagens e expressões bíblicas relevantes;
- português brasileiro contemporâneo sem descaracterização da identidade bíblica;
- pronomes pessoais referentes a Deus com inicial maiúscula, conforme convenção editorial;
- versão simplificada como extensão explicativa, nunca substituta que empobreça a versão fiel/profunda;
- estudos e aplicações não redefinem o significado do texto por conveniência terapêutica, psicológica ou devocional;
- separar texto, interpretação, aplicação, hipótese, evidência científica e opinião editorial;
- em conflito de versões, preservar ambas e abrir reconciliação, sem escolha silenciosa.

**Destino CODEX sugerido:** módulo de metodologia editorial/regras de transformação textual, com status de referência externa governada. Não copiar como constituição geral do CODEX nem substituir sua própria hierarquia epistemológica.

### 2.2 Política de status, aprovação e versões

`00_GOVERNANCA/POLITICA_DE_STATUS_E_VERSOES.md` estabelece estados editoriais controlados, separa `content_id`, `version` e `status`, e determina que merge Git, migração ou auditoria não equivalem a aprovação editorial/teológica/clínica. `TEMPLATE` é estado do artefato-modelo, não do estudo instanciado. A migração de conteúdos legados exige evidência primária e tabela de correspondência; não se inferem IDs/versões pelo nome do arquivo, passage_id, data de commit ou status.

**Destino CODEX sugerido:** padrão de proveniência e status de conteúdo externo, adaptado ao modelo genérico do CODEX sem copiar IDs ou impor o esquema da Bíblia ao catálogo CODEX.

### 2.3 Decisões DEC-2026-12-19-003 a DEC-2026-12-20-006

- **DEC-003 — APROVADA:** cada passagem da Bíblia de Estudos HNK-MAV deve possuir TE, TD e FE como unidades editoriais distintas; TE é matriz, TD e FE derivam dele conforme a cadeia normativa.
- **DEC-004 — APROVADA:** transição de terceira para segunda pessoa dirigida a Deus pode ser explicitada editorialmente (“Então digo ao Senhor”), mas não apresentada como tradução literal se essas palavras não existem no original. A aplicação é contextual, não mecânica.
- **DEC-005 — APROVADA:** separa FE oficial (público geral, deriva do TD) e FE-NA (contexto de recuperação, deriva do TE, pode dialogar com TD). “Profético” significa proclamação/exortação fundamentada nas Escrituras, não previsão ou revelação particular. “Poder Superior” é terminologia contextual de NA; não substitui mecanicamente “Deus” no texto bíblico.
- **DEC-006 — APROVADA:** aprova especificação operacional v0.1.2 e pacote alinhado; mantém gates de aprovação individual, não inicia estudos automaticamente, não altera textos bíblicos e declara expressamente que não concede direitos de reprodução/distribuição ao CODEX-HNK, Portal ou terceiros nem admite automaticamente conteúdo no catálogo CODEX.

**Destino CODEX sugerido:** registrar os princípios como requisitos de interoperabilidade para um módulo de estudos bíblicos HNK-MAV. As decisões permanecem autoridade do projeto bíblico, não decisões universais do CODEX.

## 3. Arquitetura metodológica e contratos dos templates

A especificação operacional confirma a cadeia:

`TE → TD → FE oficial`

- **TE:** estudo matriz textual, linguístico, histórico, literário e teológico; deve explicitar fontes, variantes, limites e distinção entre evidência e interpretação.
- **TD:** deriva do TE aprovado; leitura individual, reflexão e aplicação espiritual; não acrescenta exegese sem revisão do TE; não diagnostica, prescreve ou promete cura/imunidade.
- **FE oficial:** deriva do TD aprovado e mantém vínculo com TE; público geral; até 20 minutos; linguagem oral; proclamação/exortação não é revelação particular.
- **FE-NA:** modalidade contextual opcional, não quarto modelo-base; metadados `study_model: FOCADO_ESPIRITUALIDADE`, `delivery_context: NA_RECOVERY`, `content_variant: FE-NA`; fontes oficiais de NA devem ser efetivamente consultadas; não fala em nome de NA e não substitui tratamento.

Os templates consultados são artefatos `TEMPLATE`, não estudos aprovados. O template TE requer identificação do texto canônico, contexto, testemunhos, análise lexical/gramatical, comparação de traduções, exposição por unidade, mapa de afirmações/fontes e limites do que não se pode concluir. TD e FE preservam vínculo explícito com TE; FE oficial exige também TD aprovado. FE-NA exige TE aprovado e fontes de NA verificadas.

**Destino CODEX sugerido:** pacote de referência metodológica versionado sob um módulo Bíblia HNK-MAV, sem converter os templates em contratos universais de todo o produto HNK Practice.

## 4. Verificação dos textos-piloto e seus estados

### Salmo 23

O arquivo `TEXTO_HNK_MAV_APROVADO.md` identifica a redação como aprovada e consolidada. A leitura confirma escolhas editoriais que devem ser preservadas como decisões do texto-fonte, entre elas:
- imagens do pastor, pastagens verdes, águas tranquilas, vale, vara e cajado;
- explicações editoriais distinguíveis de tradução literal;
- “Então digo ao Senhor” no v. 4 como explicitação da mudança de interlocução, não frase literal do hebraico;
- “bondade” e “misericórdia” preservadas, com explicação devocional de *chesed* declarada como expansão e não esgotamento do termo;
- preservação da mesa diante dos inimigos, óleo, cálice transbordante e casa do Senhor, sem conversão em promessa automática de riqueza.

A nota de status declara TE, TD e FE oficiais NÃO_INICIADOS. O levantamento exploratório e o estudo-base histórico não são TE oficial.

### Salmo 91

O texto integral está consolidado com aprovação individual dos vv. 1–16, conforme os registros consultados. O registro de status declara TE, TD e FE NÃO_INICIADOS. O estudo/manuscrito histórico é fonte de pesquisa, não TE oficial.

A documentação preserva ressalvas exegéticas e editoriais relevantes:
- vv. 9–10: a leitura de “declara” no v. 9 é explicitação interpretativa apoiada em uma leitura sintática possível e em Rashi, não consenso obrigatório;
- v. 13: a expansão explicativa sobre força que intimida e engano destrutivo é aplicação interpretativa, não equivalência lexical obrigatória; o registro reconhece que a formulação não reproduz integralmente o segundo par poético do texto massorético;
- vv. 14–16: expansões e escolhas contemporâneas são identificadas como interpretativas; não devem ser descritas como tradução estritamente literal;
- proteção divina não equivale a imunidade a sofrimento, doença, violência ou crise; a formulação “a tempestade não terá a palavra final” é princípio teológico-explicativo, não tradução lexical;
- vv. 11–12 não autorizam colocar Deus à prova ou agir irresponsavelmente, em coerência com Mateus 4:6–7 e Lucas 4:10–12.

**Destino CODEX sugerido:** registrar os dois textos como unidades aprovadas na fonte externa, com referência e status, mas sem reproduzir integralmente seus conteúdos até resolução de direitos. Registrar os estudos como pendentes/não iniciados, sem os criar artificialmente a partir dos materiais históricos.

## 5. Direitos, licença e política de contribuição

O README define o repositório bíblico como fonte oficial, pública e versionada do projeto, mas isso não é uma licença pública de reprodução. CONTRIBUTING exige registrar fontes e direitos e proíbe publicar integralmente material de terceiros sem autorização/licença compatível. DEC-006 nega expressamente que a aprovação da especificação conceda direitos ao CODEX/Portal/terceiros.

Portanto:
- autorização do responsável para integração modular define escopo de colaboração entre projetos, mas não resolve direitos de terceiros;
- não espelhar nem reproduzir traduções, edições, estudos, citações extensas ou fontes incorporadas sem análise por componente;
- priorizar metadados, referências, hashes, estado editorial e análises originais do CODEX;
- quando houver conteúdo autoral HNK-MAV, registrar autoria e autorização específica antes de replicar o texto integral.

## 6. Matriz inicial de integração

| Componente-fonte | Estado verificado | Tratamento CODEX recomendado | Bloqueios |
|---|---|---|---|
| Princípios editoriais consolidados | Referência derivada, não substitui PDD | Referência metodológica | Verificar documento normativo controlado em caso de conflito |
| Política de status/versões | Política documental | Adaptar princípios de proveniência | Não importar IDs/estados sem mapeamento |
| DEC-003 a DEC-006 | Decisões aprovadas na fonte | Registrar como requisitos do módulo Bíblia HNK-MAV | Não universalizar para todos os domínios CODEX |
| Especificação TE/TD/FE v0.1.2 | Aprovada | Referência metodológica versionada | Não implica implementação/admissão automática |
| Templates TE/TD/FE/FE-NA | Artefatos TEMPLATE | Referenciar; mapear quando o módulo for aprovado | Não são estudos instanciados |
| Salmo 23 | Texto APROVADO; estudos NÃO_INICIADOS | Referência de conteúdo e estado | Direitos e decisão de catálogo |
| Salmo 91 | Texto APROVADO vv. 1–16; estudos NÃO_INICIADOS | Referência de conteúdo e estado | Direitos e decisão de catálogo |
| Estudos históricos/exploratórios | Históricos/não oficiais | Preservar como fontes históricas com rótulo | Não promover a TE/TD/FE |
| Fontes originais/reconciliadas | Proveniência específica | Apenas índice/hash e auditoria | Direitos e fidelidade da reconciliação |

## 7. Conclusões desta rodada

1. A integração modular é tecnicamente e editorialmente viável como **módulo governado**, preservando a Bíblia HNK-MAV como fonte autoritativa independente.
2. O CODEX pode absorver requisitos de proveniência, status, distinção texto/interpretação/aplicação e metodologia TE/TD/FE como referências do módulo, não como autoridade geral sobre todos os domínios.
3. Não há base para afirmar que Salmo 23 ou Salmo 91 já possuam estudos oficiais TE/TD/FE; os documentos dizem expressamente NÃO_INICIADOS.
4. Não há autorização documental para reproduzir textos ou estudos de terceiros no CODEX/Portal.
5. Nenhum arquivo do repositório-fonte foi alterado nesta rodada.

## 8. Próxima leitura substantiva

Prosseguir com:
1. guia mestre GPT/histórico e Banco Mestre Central, para identificar decisões vigentes versus registros históricos;
2. protocolo de produção, checklist e revisão consolidada TE/TD/FE;
3. auditorias e históricos dos Salmos 23 e 91 para confirmar proveniência, conflitos e decisões preservadas;
4. pesquisas linguísticas (hebraico, aramaico e grego), com avaliação de fontes, testemunhos, lemas, referências e limites de validação;
5. transcrições e fontes reconciliadas, mantendo-as fora de qualquer promoção automática.

**Critério de encerramento da Tarefa 1:** ainda não atendido. Falta varredura integral do CODEX (2.635 caminhos, conforme auditoria anterior), revisão das demais alterações feitas sob a interpretação antiga de exclusão total e leitura substantiva dos grupos de fontes restantes.
