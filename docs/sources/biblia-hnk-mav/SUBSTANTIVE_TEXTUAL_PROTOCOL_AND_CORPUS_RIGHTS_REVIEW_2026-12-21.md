# Vigésima rodada — protocolo textual, fontes digitais e licenças de corpus

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos lidos:** protocolo de base textual e índices linguísticos; registro de fontes digitais para conferência textual/morfológica; complemento de aptidão do CAL e recursos de aramaico bíblico.

## 1. Separação obrigatória de corpora

O protocolo determina índices independentes para:
1. hebraico bíblico;
2. aramaico bíblico;
3. grego do Novo Testamento;
4. grego da Septuaginta;
5. siríaco da Peshitta;
6. traduções/versões de comparação.

Não presumir equivalência fixa entre *nephesh/psychē*, *ruach/pneuma*, *lev/levav/kardia*, *basar/sarx* ou *neshamah/pnoē/pneuma*. A relação deve ser demonstrada por passagem e testemunho. Uma ocorrência da LXX não é ocorrência hebraica; Peshitta não é aramaico bíblico.

## 2. Política de edição e registro

O protocolo orienta BHS/BHQ para hebraico, NA28/UBS5 para NT grego, Rahlfs-Hanhart e Göttingen para LXX, fontes especializadas para aramaico e Peshitta em coluna própria. Exige registrar edição efetivamente consultada, variante, forma, lema, morfologia, sintaxe, contexto, tradução e fonte. Não declarar consulta a edição ou aparato que não ocorreu.

Os status são atribuídos por ocorrência:
- LOCALIZADA;
- TEXTO CONFERIDO;
- MORFOLOGIA CONFERIDA;
- CONTEXTO EXAMINADO;
- COMPARAÇÃO REALIZADA;
- AUDITADA;
- PENDENTE;
- NÃO CONFIRMADA.

“Não examinada” não significa “sem variante”; “pendente” não significa “confirmada”. Isso é especialmente importante para as matrizes automatizadas.

## 3. Aptidão e limites das fontes digitais

- **BHSA/ETCBC:** conjunto Text-Fabric baseado em BHS, com anotações linguísticas; não é a própria BHS com aparato. Licença indicada CC BY-NC 4.0, com restrição não comercial; não usar dados derivados em produto comercial sem resolver compatibilidade/licença.
- **OSHB/WLC:** texto baseado no Westminster Leningrad Codex, com camada de lemas/morfologia. O projeto declara CC BY 4.0 para dados/anotações e WLC como domínio público; manter atribuição e separar licença do texto e da camada anotada.
- **Groves Center/WHM:** recurso morfológico de apoio; termos de uso comercial precisam ser verificados.
- **MorphGNT/SBLGNT:** texto-base é SBLGNT, não NA28/UBS5; a licença informada separa EULA do texto e CC BY-SA da análise morfológica. Não tratar a análise como licença aberta do texto.
- **Rahlfs LXX Morphology:** conjunto morfológico anunciado como CC BY; não equivale à edição Göttingen nem substitui colação.
- **CAL:** cobre múltiplos dialetos e períodos. Filtrar para Aramaico Bíblico e identificar corpus, fonte e texto exatos; não tratar todo resultado CAL como ocorrência bíblica. O manual histórico informa que, em regra, textos são transferidos sem tags gramaticais/lexicais; não descrever CAL genericamente como corpus bíblico integralmente anotado palavra por palavra.
- **Mova/Elamur:** árvores de dependência para aramaico derivadas de MACULA, descritas como conversão experimental, sem treebank aramaico independente para validação. Apenas recurso auxiliar, nunca texto-base ou prova independente.
- **Cook (2022) e Rosenthal (1963):** referências gramaticais identificadas; consulta direta e registro de páginas ainda pendentes nas fichas de Esdras.

## 4. Implicações para a pesquisa “A Graça Salvadora”

A pesquisa ainda não possui validação uniforme de todas as referências dos índices. A extração OSHB confirma localização de ocorrências específicas, mas não substitui forma/morfologia/sintaxe por ocorrência, contexto, aparato ou consulta a gramáticas. As pesquisas aramaicas de Esdras 7:12–26 mantêm pendências de CAL lema a lema, Cook/Rosenthal, BHS/BHQ, LXX crítica e Peshitta.

O protocolo não decide dicotomia/tricotomia, não determina que “alma” seja sempre entidade imaterial, nem aprova uma antropologia filosófica completa. A exegese deve preceder síntese teológica; resultados lexicais isolados não determinam doutrina.

## 5. Direitos e integração no CODEX

A integração modular deve manter:
- licença/termos separados por texto-base e camada de anotação;
- atribuição CC BY quando aplicável;
- bloqueio de reutilização comercial de fontes CC BY-NC sem autorização;
- respeito a EULA e CC BY-SA do MorphGNT;
- verificação dos termos de WHM, CAL, Mova e demais fontes;
- metadados, versões, hashes, links e análises originais em vez de copiar corpus ou conteúdo protegido.

A permissão do responsável para integrar modularmente a Bíblia HNK-MAV não substitui a licença de bases linguísticas e fontes de terceiros usadas na pesquisa.

## 6. Conclusão

O protocolo é metodologicamente prudente e adequado como orientação de conferência, desde que suas regras de status sejam aplicadas por ocorrência. O registro de fontes refina limitações importantes, sobretudo CAL, BHSA, MorphGNT e recursos aramaicos experimentais. A pesquisa permanece preliminar; índices completos não devem ser descritos como auditados e nenhuma tese antropológica deve ser promovida a canon.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV.
