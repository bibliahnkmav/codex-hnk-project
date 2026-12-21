# Histórico de conversa — 2026-12-21 — Fronteira de escopo e roteiro CODEX-HNK

- **Projeto:** CODEX-HNK
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Data:** 2026-12-21
- **Tipo:** determinação de escopo + solicitação de roteiro
- **Status:** registro histórico preservado; a formulação inicial de exclusão ampla foi posteriormente delimitada e supersedida pela DEC-2026-12-21-007.

## 1. Determinações do proprietário

O proprietário determinou que o projeto Bíblia HNK-MAV é independente e que tudo o que pertence a esse projeto não será desenvolvido, mantido ou executado no repositório CODEX-HNK. Também determinou que o CODEX-HNK não alterará o repositório independente da Bíblia.

O proprietário solicitou:
- uma lista de dez tarefas futuras para o CODEX-HNK;
- leitura e consideração das conversas anteriores do projeto GPT;
- registro das conversas no repositório, nos históricos de chats.

## 2. Contexto consultado nesta sessão

Foram consultados:
- contexto recuperável de conversas anteriores do projeto, incluindo a análise inicial de repositórios de 2026-12-18 e a sincronização/governança de 2026-12-20;
- README atual do CODEX-HNK;
- `docs/governance/PROJECT_DECISION_REGISTER_AND_CHAT_SYNC_AUDIT_2026-12-20.md`;
- `docs/audits/HNK_PRACTICE_ARCHITECTURE_CAPABILITIES_GAPS_MATRIX_V1_2026-12-20.md`;
- decisão de incubação da vertente Espírita/Kardecista;
- charter, README e dossiê de decisões pendentes do domínio Espírita/Kardecista;
- árvore atual de `docs/`, `content/` e `domains/`;
- commits recentes da branch `main`.

## 3. Limitação de recuperação dos chats

A interface disponibilizou contexto resumido e referências de conversas anteriores, mas não uma exportação integral e enumerável de todos os chats do projeto GPT. O próprio registro de auditoria de 2026-12-20 também documenta essa limitação.

Portanto, este registro não afirma que todos os chats históricos foram lidos integralmente. As conversas disponíveis foram consideradas; a reconciliação exaustiva depende de acesso aos demais transcripts/exportações. Nenhuma decisão ausente foi inventada.

## 4. Estado do roteiro

Foi preparado o documento:
`docs/governance/ROADMAP_10_TAREFAS_CODEX_HNK_2026-12-21.md`

As dez tarefas estão classificadas como PROPOSTA DE ROTEIRO — AGUARDANDO APROVAÇÃO DO PROPRIETÁRIO. Sua publicação não equivale a aprovação do roteiro nem autoriza a execução automática de todas as tarefas.

## 5. Regra operacional de histórico daqui em diante

Toda conversa relacionada ao CODEX-HNK deverá ser registrada no repositório com:
- data e assunto;
- solicitação e determinações do proprietário;
- decisões aprovadas e decisões não aprovadas;
- propostas e alternativas;
- arquivos, issues, commits e testes afetados;
- pendências, bloqueios e próximo passo;
- distinção explícita entre decidido, proposto, implementado, testado e liberado.

O registro deve preservar histórico e proveniência, sem transcrever segredos ou dados pessoais sensíveis. Cada conversa deverá ser indexada no índice central de histórico.

## 6. Não execução

Nesta conversa não foram alterados códigos, contratos, conteúdos de domínio, arquivos de projeto independente ou releases. Foram preparados apenas o roteiro e o registro desta conversa.


## 7. Aprovação do roteiro e início da tarefa 01 — 2026-12-21

O proprietário respondeu **AS** ao roteiro das dez tarefas. Pelo protocolo do projeto, isso aprova o roteiro e autoriza avançar para a primeira tarefa.

A tarefa 01 foi iniciada como auditoria de fronteira de escopo. A inspeção direcionada identificou sete documentos/seções explicitamente relacionados à Bíblia HNK-MAV e quatro materiais MAV cuja relação com o projeto editorial bíblico não pôde ser estabelecida com segurança. Nenhum desses materiais foi removido ou editado nesta etapa.

Relatório produzido:
`docs/audits/CODEX_SCOPE_BOUNDARY_AUDIT_2026-12-21.md`

Estado:
- auditoria documental direcionada: concluída;
- inventário inicial: concluído;
- varredura textual integral: pendente;
- classificação de materiais MAV ambíguos: pendente;
- remoção/alteração: não iniciada, aguardando aprovação específica do plano de remediação;
- repositório independente da Bíblia HNK-MAV: nenhuma operação executada.

## 8. Conversas e arquivos anteriores recuperados nesta etapa

Foram lidos os materiais de contexto enviados ao projeto:
- `Análise dos repositórios HNK.txt` (duas versões/arquivos enviados): panorama de repositórios, arquitetura, Day 1, riscos de integração e proposta histórica de relacionamento entre sistemas;
- `Vertente espírita HNK.txt`: regra de separação entre CODEX-HNK, HNK-KODE e Bíblia HNK-MAV, com a Bíblia como projeto externo e autônomo;
- `Aprovação e próxima etapa.txt`: proposta de evolução arquitetural CODEX-HNK V2 baseada na estrutura de cinco operações × cinco níveis do Liber KKK, fundamentos HNK, matriz de compatibilidade e prioridade de Evocação/Invocação.

A proposta V2 foi incluída na tarefa 03 do roteiro como matéria a avaliar. Não foi aprovada como arquitetura canônica nesta conversa.

A recuperação de arquivos enviados não equivale à leitura integral de todos os chats históricos da conta/projeto GPT. A limitação permanece registrada.


## 9. Nota de supersessão — DEC-2026-12-21-007

A formulação da seção 1 registra fielmente uma determinação inicial de separação entre projetos, mas não deve ser lida hoje como proibição absoluta de consultar, referenciar ou incorporar materiais da Bíblia HNK-MAV no CODEX-HNK.

A decisão posterior **DEC-2026-12-21-007 — Integração modular da Bíblia HNK-MAV**, aprovada pelo proprietário, esclareceu a fronteira vigente:
- a Bíblia HNK-MAV continua independente e seu repositório permanece somente leitura para o CODEX-HNK;
- o CODEX pode consultar e admitir seletivamente materiais pertinentes como fontes externas modulares;
- cada uso exige proveniência exata, status editorial, evidência de aprovação, direitos compatíveis com o uso pretendido e rastreabilidade;
- referência ou adaptação não transfere autoridade editorial nem promove automaticamente o material a cânone CODEX;
- não há espelhamento integral automático nem escrita no repositório-fonte.

Assim, a seção 1 permanece como histórico da determinação inicial; em caso de conflito operacional, prevalece a DEC-2026-12-21-007 e os documentos vigentes que a implementam. A regra de independência entre os projetos permanece válida; a antiga leitura de exclusão absoluta de materiais foi supersedida.
