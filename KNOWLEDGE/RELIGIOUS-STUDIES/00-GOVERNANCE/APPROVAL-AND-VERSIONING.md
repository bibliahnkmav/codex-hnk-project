# POLÍTICA DE APROVAÇÃO E VERSIONAMENTO

**Identificador:** CODEX-RELIGIOUS-STUDIES-APPROVAL-VERSIONING  
**Versão:** 1.0  
**Estado:** APPROVED  
**Domínio:** ESTUDO DAS TRADIÇÕES ESPIRITUAIS — CODEX-HNK

## 1. Objetivo

Estabelecer critérios para elaboração, revisão, verificação, aprovação, publicação, versionamento e substituição dos documentos deste domínio, garantindo autoridade identificável, estado explícito, histórico rastreável e preservação da integridade documental.

A existência de um arquivo, sua inclusão em uma branch ou sua utilização em conversa não o torna, por si só, referência oficial.

## 2. Princípios

1. **Aprovação explícita:** nenhum documento é aprovado sem manifestação inequívoca da autoridade competente.
2. **Rastreabilidade:** decisões, revisões, versões e publicações devem ser verificáveis.
3. **Integridade:** alterações não podem ser apresentadas como parte de uma versão anteriormente aprovada.
4. **Separação de etapas:** elaboração, revisão, verificação de fontes e aprovação são atividades distintas.
5. **Preservação histórica:** versões substituídas permanecem identificáveis.
6. **Transparência:** limitações, lacunas, reconstruções e incertezas devem ser declaradas.
7. **Autonomia dos projetos:** esta política não transfere autoridade entre CODEX-HNK, HNK-KODE e Bíblia HNK-MAV.

## 3. Autoridade de aprovação

A aprovação cabe ao responsável autorizado pelo projeto ou domínio, respeitando a governança geral do CODEX-HNK e a Carta de Pesquisa.

Colaboradores e assistentes podem elaborar propostas, revisar, analisar e recomendar alterações. Essas atividades não equivalem à aprovação.

A aprovação de um documento não autoriza automaticamente alterar outros documentos, modificar o escopo, transferir conteúdo entre repositórios, declarar fontes verificadas sem verificação ou iniciar implementações fora do escopo aprovado.

Conflitos de autoridade, escopo ou interpretação devem ser resolvidos antes da publicação.

## 4. Estados documentais

| Estado | Significado |
|---|---|
| `DRAFT` | Em elaboração; não constitui referência oficial. |
| `UNDER_REVIEW` | Submetido à revisão; ainda não aprovado. |
| `SOURCE_VERIFIED` | Fontes pertinentes verificadas conforme a política de fontes; não significa aprovação editorial. |
| `APPROVED` | Aprovado pela autoridade competente. |
| `SUPERSEDED` | Substituído por versão ou documento posterior formalmente identificado. |

Os estados representam condições distintas. Verificação de fontes não substitui revisão ou aprovação. O estado atual deve refletir a condição documental vigente.

## 5. Fluxo documental

1. **Elaboração:** criar o documento com escopo, identificação, versão inicial e estado `DRAFT`.
2. **Revisão:** avaliar coerência, completude, terminologia, governança e contradições. Utilizar `UNDER_REVIEW`.
3. **Verificação de fontes:** quando aplicável, conferir referências, citações, edições, autoria e proveniência. Utilizar `SOURCE_VERIFIED` somente quando os critérios pertinentes forem atendidos.
4. **Aprovação:** obter manifestação explícita da autoridade competente, registrar a decisão e atualizar para `APPROVED`.
5. **Publicação:** inserir ou atualizar o documento no caminho oficial do repositório, com mensagem de commit clara.
6. **Verificação pós-publicação:** recuperar o arquivo e confirmar caminho, conteúdo, estado e commit.

Falhas identificadas exigem retorno à etapa pertinente. Não se deve avançar artificialmente um estado para contornar pendências.

## 6. Comandos operacionais

- **AS — APROVADO, SIGA PARA O PRÓXIMO:** aprovação explícita do material apresentado e autorização para executar a próxima etapa prevista, dentro do escopo e das condições declaradas.
- **MS — MERGED, SIGA PARA O PRÓXIMO:** confirmação de incorporação. A continuidade depende de confirmar a incorporação e o estado resultante.

Os comandos devem ser interpretados no contexto imediato. Havendo mais de um material pendente ou ambiguidade sobre o objeto, deve-se esclarecer a que documento ou alteração se referem.

Uma aprovação condicionada a uma correção autoriza somente a correção expressamente descrita. Não autoriza mudanças adicionais ou silenciosas.

MS não substitui a verificação técnica de merge, commit ou publicação.

## 7. Versionamento

Utilizar o formato `MAJOR.MINOR`.

- **MAJOR:** mudança substancial de finalidade, escopo, estrutura normativa ou critérios que altere a interpretação ou aplicação.
- **MINOR:** acréscimo, esclarecimento ou ajuste compatível com a finalidade e os critérios estabelecidos, sem alteração substancial de autoridade ou sentido.

Correções tipográficas ou de formatação sem alteração de significado podem ser registradas sem elevar a versão, desde que rastreáveis. A versão no cabeçalho deve corresponder ao histórico. Não reutilizar números de versão para conteúdos diferentes.

## 8. Histórico de alterações

Documentos governamentais aprovados devem registrar versão, data, estado resultante, resumo das mudanças, motivo e referência à decisão ou aprovação, quando disponível.

Correções devem identificar o erro e a correção. Alterações decorrentes de novas evidências devem indicar as fontes pertinentes. Não atribuir retroativamente decisão, data, aprovação ou verificação não documentada.

## 9. Substituição e preservação

Ao substituir uma versão:
1. identificar a versão anterior;
2. registrar o motivo da substituição;
3. marcar a versão anterior como `SUPERSEDED`, quando mantida como documento independente;
4. preservar histórico e commits;
5. atualizar referências internas de forma controlada.

A substituição não autoriza apagar o histórico ou reescrever decisões anteriores.

## 10. Revisão de documentos aprovados

Documentos aprovados podem ser revistos diante de novas fontes, erro identificado, conflito com autoridade superior, mudança legítima de escopo, necessidade de esclarecimento relevante ou revisão periódica prevista.

A revisão gera proposta identificável. Até a aprovação e publicação da nova versão, permanece oficial a versão anteriormente aprovada e publicada.

Erros graves que possam induzir a decisões incorretas devem ser registrados e podem justificar a suspensão cautelar do trecho afetado enquanto a autoridade competente avalia a correção.

## 11. Hierarquia e relação entre documentos de governança

A **Carta de Pesquisa (RESEARCH-CHARTER.md)** estabelece o mandato, os limites e os princípios superiores do domínio ESTUDO DAS TRADIÇÕES ESPIRITUAIS — CODEX-HNK.

As políticas abaixo são documentos complementares, cada uma com escopo próprio:

- **RESEARCH-METHODOLOGY.md:** método de pesquisa, análise e apresentação.
- **SOURCE-POLICY.md:** seleção, avaliação, verificação e registro das fontes.
- **TERMINOLOGY-POLICY.md:** tratamento, descrição e padronização dos termos.
- **APPROVAL-AND-VERSIONING.md:** estados, autoridades, aprovação, publicação e versionamento.

Essas políticas não estabelecem subordinação artificial entre si. Devem ser aplicadas conjuntamente, dentro de seus escopos e em conformidade com a Carta de Pesquisa.

Em caso de conflito, prevalece a Carta de Pesquisa. Conflitos entre políticas complementares devem ser registrados e resolvidos por revisão formal; não se presume superioridade de uma política sobre outra por sua posição na lista ou na estrutura de diretórios.

## 12. Materiais auxiliares

Notas, rascunhos, transcrições, tabelas de trabalho e mapas preliminares podem apoiar a pesquisa, mas não adquirem autoridade normativa automaticamente. Devem indicar seu caráter preliminar e, quando possível, apontar o documento aprovado relacionado.

Uma conversa ou mensagem pode constituir evidência de decisão somente quando conteúdo, autoria, contexto e objeto forem suficientemente claros. A formalização no repositório deve preservar essa proveniência.

## 13. Integridade e prevenção de alterações indevidas

É vedado:
- alterar conteúdo aprovado sem registrar a mudança;
- apresentar reconstrução como reprodução literal de documento não recuperado;
- declarar revisão ou verificação de fontes sem executá-la;
- declarar publicação, merge ou commit sem confirmação;
- remover ressalvas de incerteza sem evidência;
- misturar materiais de projetos distintos sem autorização e justificativa;
- transformar interpretação, hipótese ou relato em fato estabelecido;
- atribuir estado `APPROVED` a conteúdo sem aprovação legítima.

Quando a redação original não estiver disponível, qualquer reconstrução deve ser identificada como tal, acompanhada de nota de integridade e submetida à aprovação correspondente.

## 14. Separação entre projetos

- **CODEX-HNK:** mantém sua governança e autoridade sobre este domínio de pesquisa.
- **HNK-KODE:** permanece projeto independente, com identidade, responsabilidades e autoridade próprias.
- **Bíblia HNK-MAV:** permanece projeto independente, com autoridade editorial exclusiva sobre seu conteúdo bíblico e seus estudos.

A publicação desta política no CODEX-HNK não transfere conteúdo, decisões, obrigações ou autoridade para os outros repositórios. Relações entre projetos exigem justificativa, delimitação e autorização compatíveis com suas governanças.

## 15. Checklist antes da publicação

- [ ] Caminho e domínio corretos.
- [ ] Escopo definido e compatível com a governança.
- [ ] Autoridade de aprovação identificada.
- [ ] Conteúdo revisado.
- [ ] Fontes verificadas, quando aplicável.
- [ ] Estado documental correto.
- [ ] Versão e histórico coerentes.
- [ ] Lacunas e incertezas preservadas.
- [ ] Ausência de transferência indevida entre projetos.
- [ ] Aprovação explícita registrada.
- [ ] Commit e publicação verificados.

## 16. Princípio fundamental

Um documento somente constitui referência oficial vigente quando sua autoridade é legítima, seu conteúdo e estado são claros, sua aprovação foi explícita e sua publicação foi verificada no repositório correspondente.

A governança documental deve permitir identificar o que está escrito, quem autorizou, em qual versão, com quais fontes, em que momento e sob quais limites.

## Histórico de alterações

| Versão | Estado | Descrição |
|---|---|---|
| 1.0 | APPROVED | Estabelecimento da política de aprovação, estados documentais, fluxo, versionamento, preservação e hierarquia das políticas de governança. |

## Nota de integridade documental

Esta versão foi consolidada a partir do escopo, dos tópicos e das decisões recuperáveis do trabalho aprovado nesta conversa. A redação integral da minuta anteriormente apresentada não estava disponível para recuperação literal. Portanto, este arquivo é uma consolidação documental identificada e não uma transcrição palavra por palavra daquela minuta. A correção da seção 11 — Carta de Pesquisa como autoridade superior e políticas complementares sem subordinação artificial entre si — foi autorizada expressamente antes da publicação.
