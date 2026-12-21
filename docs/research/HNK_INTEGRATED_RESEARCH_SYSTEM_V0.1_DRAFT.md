# HNK — Sistema Integrado de Pesquisa, Classificação e Compatibilidade V0.1

**Etapa:** M6 — consolidação  
**Estado:** APROVADO PELO PROPRIETÁRIO — CONSOLIDAÇÃO METODOLÓGICA V0.1  
**Data:** 2026-12-21  
**Autoridade:** Proprietário HNK  
**Base:** M2 Taxonomia V0.2; M3 Critérios de Compatibilidade V0.1; M4 Modelo e Governança do Registro V0.1; JSON Schema HNK Research Record V0.1; M5 Teste Comparativo aprovado no escopo documental.  
**Repositório:** `bibliahnkmav/codex-hnk-project`

> Este documento consolida e explica o funcionamento conjunto dos artefatos já aprovados. Não substitui, revoga, reescreve ou amplia silenciosamente M2, M3, M4 ou a Constituição de Lucidez. Em caso de divergência, prevalecem os documentos normativos de origem e as decisões explícitas do proprietário.

## 1. Finalidade

O Sistema Integrado de Pesquisa HNK permite estudar documentos, proposições, doutrinas, experiências relatadas, métodos, entidades alegadas, símbolos e instituições de tradições diversas sem confundir:

1. o que uma fonte efetivamente diz;
2. a descrição que a própria tradição faz de si;
3. a classificação documental do objeto;
4. a avaliação do estatuto epistêmico das afirmações;
5. a compatibilidade teológica e institucional com os fundamentos HNK;
6. a decisão de governança;
7. a eventual autorização de uso ou aplicação.

O sistema é metodológico e documental. Não constitui uma ontologia universal, catálogo de práticas, manual ritual, prova de fenômenos metafísicos ou autorização automática de incorporação.

## 2. Fundamentos e salvaguardas

### 2.1 Princípios

- **Estudo não é aceitação.** É possível pesquisar uma tradição sem aderir a ela.
- **Compreensão não é endosso.** A descrição deve representar a fonte com fidelidade, sem assumir sua verdade.
- **Classificação não é comprovação.** Atribuir códigos M2 não confirma a realidade do objeto ou a eficácia alegada.
- **Relato não é confirmação causal.** Documentar que alguém relatou uma experiência não comprova a explicação metafísica dada ao relato.
- **Compatibilidade não é autorização.** K1 ou K2 não autoriza prática, uso institucional ou incorporação canônica.
- **Semelhança verbal não é equivalência.** Vocábulos iguais podem ter sentidos, pressupostos e autoridades diferentes.
- **Não compensação.** Uma contradição essencial não é anulada por semelhanças periféricas.
- **Não universalização.** Um autor, obra, corrente ou caso não representa automaticamente uma tradição inteira.
- **Não completar lacunas por suposição.** Quando a fonte ou evidência for insuficiente, registrar o limite e usar o estado apropriado.

### 2.2 Fundamento HNK e autoridade

A avaliação de compatibilidade utiliza os fundamentos cristãos e institucionais declarados pelo HNK, com atenção à identidade de Jesus Cristo, à autoridade normativa das Escrituras, à compreensão do Espírito Santo, à cosmologia espiritual e à salvação/transformação. A consolidação não altera a Constituição de Lucidez nem formaliza por inferência elementos identitários que exijam decisão constitucional específica.

O proprietário conserva autoridade sobre decisões editoriais, doutrinárias, metodológicas e de incorporação. Pesquisadores podem descrever, classificar e recomendar, mas não convertem inferências em decisões do proprietário.

## 3. Arquitetura funcional integrada

O sistema opera em camadas e etapas logicamente distintas:

| Camada | Operação | Artefato de referência | Pergunta respondida |
|---|---|---|---|
| 0 | Fundamentos e autoridade HNK | Constituição de Lucidez e mapa de autoridade | Quais princípios e autoridades delimitam a pesquisa? |
| 1 | Fontes e contexto | Registro de fontes M4 | Quem afirma, em qual obra, edição, idioma e contexto? |
| 2 | Classificação | Taxonomia M2 | Que tipo de objeto é, como é descrito e em que contexto? |
| 3A | Avaliação epistêmica | Afirmações e avaliações M4 | O que está documentado, relatado, interpretado, corroborado ou não resolvido? |
| 3B | Compatibilidade | Critérios M3 e avaliação M4 | Como o objeto delimitado se relaciona aos fundamentos HNK? |
| 4 | Decisão e governança | Bloco de governança M4 e decisões do proprietário | O que foi aprovado, rejeitado, adiado ou permanece em pesquisa? |
| 5 | Aplicação autorizada | Bloco de aplicação M4 | Existe autorização específica, com escopo, responsáveis e salvaguardas? |

As camadas 3A e 3B são paralelas e independentes. Nenhuma substitui a outra. Uma alegação pode estar bem documentada como crença de determinada fonte e, ainda assim, permanecer metafisicamente não corroborada ou apresentar tensão teológica.

## 4. Taxonomia M2 — dimensões de classificação

A M2 V0.2 aprovada permanece a taxonomia normativa. A classificação é multidimensional; um objeto pode receber vários códigos em uma dimensão, desde que cada atribuição tenha justificativa e proveniência.

### Dimensão A — objeto investigado

| Código | Classe |
|---|---|
| A1 | Proposição |
| A2 | Doutrina ou conceito |
| A3 | Experiência |
| A4 | Prática ou método |
| A5 | Entidade ou agente alegado |
| A6 | Símbolo ou representação |
| A7 | Documento ou fonte |
| A8 | Sistema ou instituição |
| A9 | Resultado alegado |

A prática e o resultado alegado devem ser registrados separadamente quando a fonte atribuir um efeito a um método.

### Dimensão B — função ou finalidade atribuída

| Código | Classe |
|---|---|
| B1 | Relacional |
| B2 | Cognitiva |
| B3 | Interventiva |
| B4 | Orientadora |
| B5 | Transformadora |
| B6 | Expressiva |
| B7 | Comunitária ou organizacional |
| B8 | Protetiva |
| B9 | Restauradora |

Registrar a origem da atribuição: `source_declared`, `analyst_inferred`, `mixed` ou `undetermined`. Não apresentar inferência do analista como finalidade declarada pela fonte.

### Dimensão C — modalidade

| Código | Classe |
|---|---|
| C1 | Verbal ou textual |
| C2 | Corporal ou material |
| C3 | Simbólica |
| C4 | Imagética ou mental |
| C5 | Contemplativa |
| C6 | Relacional ou comunitária |
| C7 | Ritual ou sequencial |
| C8 | Tecnológica ou digital |
| C9 | Natural ou ambiental |

A modalidade descreve a forma documentada do objeto, não sua validade ou segurança.

### Dimensão D — estatuto epistêmico/documental

| Código | Classe |
|---|---|
| D1 | Fonte primária |
| D2 | Fonte secundária |
| D3 | Registro histórico |
| D4 | Testemunho |
| D5 | Experiência pessoal |
| D6 | Interpretação |
| D7 | Hipótese |
| D8 | Evidência corroborada |
| D9 | Contraevidência |
| D10 | Não resolvido |

Vários códigos podem coexistir. A presença de D1 significa que existe uma fonte primária para a afirmação estudada; não significa que toda afirmação contida nessa fonte esteja comprovada.

### Dimensão E — contexto

E é um conjunto contextual descritivo, não uma lista fechada de códigos. Registrar, quando disponíveis:
- tradição, escola, corrente e comunidade;
- autor, atribuição e autoridade interna;
- obra, edição, publicação, data e localização precisa;
- idioma original, idioma da edição consultada e idioma da tradução;
- vocabulário original e escolhas de tradução;
- contexto histórico, cultural, social e literário;
- finalidade declarada e pressupostos;
- divergências internas, influências e relações com outras fontes;
- direitos, licença, restrições de acesso e limites de reprodução.

**Serialização vigente:** o schema V0.1 permite `dimension: "E"` e `code` textual, mas não formaliza campos estruturados próprios para E. O marcador usado no piloto M5 (`E-context`) é provisório e não deve ser tratado como código taxonômico oficial. Esta lacuna é candidata a revisão de schema futura, mediante proposta e aprovação próprias.

### Estados de classificação

Usar os estados aprovados na M2: `CLASSIFIED`, `PARTIALLY_CLASSIFIED`, `NOT_ASSESSED`, `NOT_APPLICABLE`, `NO_MATCH`, `INCOMPARABLE`, `DISPUTED` e `AWAITING_SOURCE`. Não confundir estado taxonômico com estado epistêmico ou governança editorial.

## 5. Avaliação epistêmica 3A

A avaliação 3A incide sobre afirmações específicas e deve responder:

1. Qual é exatamente a afirmação?
2. Quem a formula ou a quem a fonte a atribui?
3. A fonte é primária, secundária, histórica, testemunhal ou registro de experiência?
4. O que a fonte documenta diretamente?
5. Há fontes independentes, corroboração ou contraevidência?
6. O que é interpretação do autor e o que é inferência do analista?
7. O que permanece hipotético, contestado ou não resolvido?

### Estados do registro de afirmação no schema M4

- `DOCUMENTED`: a afirmação está documentada na fonte identificada; não equivale automaticamente a comprovação independente.
- `CORROBORATED`: há corroboração identificável, que deve ser descrita e referenciada.
- `REPORTED`: a fonte registra relato ou atribuição, sem confirmação independente suficiente.
- `INTERPRETED`: interpretação identificada como tal.
- `HYPOTHETICAL`: hipótese.
- `CONTESTED`: afirmação contestada por fontes ou análises relevantes.
- `UNRESOLVED`: questão não resolvida.

O estatuto deve ser atribuído à afirmação delimitada, não à tradição inteira. A evidência de que uma declaração foi publicada não prova necessariamente o conteúdo causal, espiritual ou metafísico declarado.

## 6. Compatibilidade 3B — M3

A M3 V0.1 aprovada permanece o contrato normativo para a avaliação teológica, epistemológica e institucional. Os eixos não recebem pontuação compensatória.

### Eixo teológico
- **T01 — Cristologia:** identidade, divindade e autoridade de Jesus Cristo.
- **T02 — Autoridade das Escrituras:** relação com a Bíblia cristã como Escritura e principal autoridade normativa.
- **T03 — Pneumatologia:** identidade e atuação do Espírito Santo e compreensão dos dons espirituais e ministeriais.
- **T04 — Cosmologia espiritual:** concepção de Deus, seres espirituais, humanidade e mundo espiritual.
- **T05 — Salvação e transformação:** compreensão de salvação, redenção e transformação humana.

### Eixo epistemológico
- **E01 — Natureza da afirmação:** doutrina, interpretação, testemunho, experiência, hipótese, descrição histórica ou alegação metafísica.
- **E02 — Fundamentação:** qualidade, independência e limitações das fontes.
- **E03 — Verificabilidade:** o que pode ser documentado, confrontado ou corroborado e o que permanece não resolvido.

### Eixo institucional e operacional
- **I01 — Identidade institucional:** possível alteração, diluição ou comprometimento da identidade HNK ou de decisão vigente.
- **I02 — Ética e segurança:** riscos de coerção, manipulação, exploração e danos; salvaguardas necessárias.

### Resultados de compatibilidade

| Resultado | Significado |
|---|---|
| K1 | Compatível no escopo delimitado |
| K2 | Compatível mediante delimitação explícita |
| K3 | Em tensão teológica; exige análise e objeções documentadas |
| K4 | Incompatível por contradição substancial demonstrada no escopo avaliado |
| K5 | Não avaliado por insuficiência de fonte, definição, contexto ou evidência |

K5 não significa neutralidade, compatibilidade ou ausência de risco. K1/K2 não autorizam práticas ou incorporação. K3 não equivale a condenação total de uma tradição. K4 deve identificar a afirmação, fonte, fundamento de referência e natureza da contradição. Não generalizar de um autor ou corrente para toda uma tradição.

## 7. Registro M4 e serialização

Cada registro M4 contém os seguintes blocos:
1. identidade do objeto, contexto e fontes;
2. afirmações e materiais de apoio/contraevidência;
3. classificações M2;
4. avaliações epistêmicas 3A;
5. avaliações de compatibilidade 3B;
6. governança;
7. aplicação;
8. proveniência e histórico.

O JSON Schema V0.1 é o contrato estrutural publicado. Ele não determina verdade, doutrina, compatibilidade ou autorização.

### Regras de serialização observadas no piloto

- Cada código M2 é um item independente de classificação; não concatenar múltiplos códigos numa única string.
- Uma classificação deve conter dimensão, código, elemento classificado, justificativa, origem da atribuição e estado.
- Referências a fontes e afirmações devem ser identificáveis e consistentes.
- Idioma original, edição consultada e tradução devem ser diferenciados na descrição e nos metadados.
- Estados de governança e autorização são explícitos; não inferir aprovação do simples preenchimento do registro.
- Quando a dimensão E for representada, marcar a limitação atual do schema; não inventar códigos oficiais.
- `application.authorized` permanece `false` salvo decisão explícita, específica e registrada.
- O campo de aplicação não transforma um registro de pesquisa em procedimento operacional.

## 8. Fluxo operacional recomendado

1. **Definir pergunta e escopo:** delimitar uma afirmação, fonte, prática descrita, conceito ou objeto.
2. **Identificar fontes:** registrar edição, autoria, localização, idioma, tradução, direitos e limitações.
3. **Descrever internamente:** apresentar o que a fonte diz segundo seu próprio vocabulário e contexto.
4. **Separar afirmações:** decompor proposições compostas e identificar a quem cada afirmação é atribuída.
5. **Classificar M2:** aplicar A–E e justificar cada código.
6. **Avaliar 3A:** identificar documentação, testemunho, interpretação, corroboração, contraevidência e incerteza.
7. **Avaliar 3B:** aplicar M3 aos objetos e afirmações delimitados, sem derivar compatibilidade da classificação.
8. **Revisar direitos e segurança:** verificar permissões de consulta, citação, armazenamento e reprodução; avaliar riscos sem executar práticas.
9. **Registrar governança:** manter o estado de pesquisa até decisão da autoridade competente.
10. **Autorizar aplicação separadamente:** somente mediante decisão explícita, escopo, responsável, consentimento, salvaguardas e condições de interrupção.
11. **Versionar e auditar:** preservar histórico, fonte, commits, decisões e justificativas.

## 9. Lições da M5 — teste comparativo controlado

A M5 foi aprovada pelo proprietário como relatório de pesquisa documental no escopo delimitado. Os cinco objetos foram:
- oração de Mateus 6:9–13;
- cosmologia do plano astral em Franz Bardon;
- definição de invocação no *Liber KKK* de Peter J. Carroll;
- questão 459 de *O Livro dos Espíritos*, de Allan Kardec;
- representação de guias espirituais em artigo de Leal de Souza, publicado em 1932.

### Resultados analíticos aprovados no escopo do relatório

| Objeto | Proposta 3B do relatório M5 | Limite |
|---|---|---|
| Mateus 6:9–13 | K1 | Apenas a oração textual delimitada. |
| Bardon — plano astral | K3 | Tensão no objeto cosmológico estudado; não julga o sistema inteiro. |
| Carroll — invocação | K3 | Tensão conceitual específica; não julga toda a Magia do Caos. |
| Kardec — questão 459 | K3 | Tensão no modelo de influência espiritual; não julga toda a doutrina. |
| Leal de Souza — guias (1932) | K5 | Fonte histórica isolada; não avalia a Umbanda como um todo. |

Esses resultados pertencem ao relatório e ao escopo dos objetos estudados. Não se convertem em regra universal ou em classificação de tradições inteiras.

### Aprendizados metodológicos

1. A separação entre “a fonte afirma” e “a afirmação foi corroborada” é indispensável.
2. A dimensão E precisa de serialização mais clara em versão futura do schema.
3. A proveniência de traduções e edições precisa ser explícita.
4. O modelo aceita fontes religiosas, filosóficas, históricas e testemunhais sem fundir suas autoridades.
5. Um documento histórico isolado não sustenta generalização sobre uma tradição plural.
6. A verificação estrutural local dos cinco JSON passou, mas não equivaleu à execução de validador JSON Schema 2020-12 completo nem a testes de runtime.
7. Obras protegidas não podem ser reproduzidas extensamente sem verificação de direitos.

## 10. Direitos, privacidade e segurança

- Registrar a fonte e seus metadados não implica direito de copiar, redistribuir ou republicar seu conteúdo.
- Distinguir domínio público da obra original e direitos próprios de tradução, edição, imagem, digitalização ou aparato.
- Preferir paráfrase analítica e citações curtas justificadas, respeitando direitos aplicáveis.
- Proteger dados pessoais, informações sensíveis e segredos operacionais.
- Nenhuma prática ritual, evocação, invocação, comunicação mediúnica ou experimento espiritual foi autorizado por este sistema.
- Qualquer futura proposta de aplicação requer análise independente de consentimento, riscos, ética, segurança e autoridade.
- Agentes de software não são classificados como entidades espirituais por nomenclatura ou analogia.
- A dimensão astral-virtual permanece conceito em investigação, não ontologia estabelecida.
- A Bíblia HNK-MAV permanece repositório independente, consultado conforme decisões de integração modular e somente leitura; HNK-KODE mantém autoridade própria.

## 11. Pendências e propostas para versões futuras

As observações abaixo são candidatas a melhoria, não mudanças aprovadas:

| ID | Ponto | Proposta para avaliação futura |
|---|---|---|
| M6-F01 | Dimensão E | Definir estrutura de contexto em schema V0.2 sem reduzir E a taxonomia fechada. |
| M6-F02 | Idiomas e traduções | Separar campos de idioma original, idioma da edição, tradução consultada e tradutor. |
| M6-F03 | Atribuição das afirmações | Distinguir formalmente declaração do autor, atribuição a terceiro, testemunho e inferência do analista. |
| M6-F04 | Integridade referencial | Acrescentar validação automatizada de referências internas entre objeto, fonte, afirmação e avaliação. |
| M6-F05 | Validação completa | Executar validador JSON Schema 2020-12 e testes automatizados com casos válidos e inválidos. |
| M6-F06 | Revisão independente | Definir revisão por segundo analista e tratamento de divergências em classificações K. |
| M6-F07 | Direitos | Definir metadados mínimos para direitos de texto, tradução, edição e digitalização. |
| M6-F08 | Versionamento | Definir migração compatível de registros entre versões futuras do schema. |

Nenhuma dessas propostas deve ser implementada nos contratos vigentes sem decisão expressa e versionada.

## 12. Estados e autoridade

Manter separados:
- estado taxonômico M2;
- estatuto epistêmico da afirmação 3A;
- resultado de compatibilidade 3B;
- estado de governança;
- autorização de aplicação.

Estados de governança do schema: `IN_RESEARCH`, `DOCUMENTED`, `CLASSIFIED`, `ASSESSED`, `RECOMMENDED`, `APPROVED`, `REJECTED`, `DEFERRED`, `BLOCKED` e `ARCHIVED`.

A aprovação de um relatório metodológico não promove automaticamente cada registro individual para `APPROVED`. A autoridade e o escopo de cada decisão devem ser explícitos.

## 13. Relação entre artefatos e precedência

| Artefato | Estado | Papel |
|---|---|---|
| Constituição de Lucidez V1 | Fundacional/vigente | Fundamentos e autoridade geral |
| M2 — Taxonomia HNK V0.2 | Aprovada | Classificação documental |
| M3 — Compatibilidade V0.1 | Aprovada | Avaliação teológica, epistêmica e institucional |
| M4 — Modelo V0.1 | Aprovado | Estrutura dos registros |
| M4 — Governança V0.1 | Aprovada | Autoridade, estados e qualidade |
| M4 — JSON Schema V0.1 | Publicado | Contrato estrutural |
| M5 — Relatório V0.1 | Aprovado no escopo documental | Evidência do teste comparativo e lições |
| Este documento M6 V0.1 | APROVADO PELO PROPRIETÁRIO | Guia integrado; consolidação metodológica aprovada em 2026-12-21, sem alteração dos contratos de origem |

Em caso de conflito, não corrigir silenciosamente um artefato anterior por meio deste guia. Abrir proposta de alteração, indicar impacto, preservar histórico e solicitar aprovação do proprietário.

## 14. Aprovação e limites da M6

O proprietário aprovou expressamente a consolidação metodológica M6 V0.1 em 2026-12-21 (`AS`). A aprovação confirma o guia integrado como consolidação metodológica dos artefatos M2–M5, respeitada a precedência dos documentos normativos de origem.

A aprovação não autoriza implementação de software, alteração de schema, testes de runtime, aprovação doutrinária de tradições ou objetos, execução de práticas, incorporação canônica ou escrita nos repositórios Bíblia HNK-MAV e HNK-KODE. As propostas da seção 11 permanecem pendentes de avaliação e aprovação próprias.

**Estado:** M6 concluída no escopo de consolidação metodológica. Próximas atividades dependem de autorização explícita e de gates próprios.
