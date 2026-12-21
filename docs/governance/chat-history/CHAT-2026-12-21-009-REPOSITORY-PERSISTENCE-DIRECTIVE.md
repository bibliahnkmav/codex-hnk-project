# CODEX-HNK — Registro de Conversa e Diretriz de Persistência no Repositório

**Data:** 2026-12-21  
**Tipo:** decisão operacional / governança de continuidade  
**Repositório:** `bibliahnkmav/codex-hnk-project`  
**Estado:** diretriz recebida do proprietário; registro publicado

## 1. Diretriz do proprietário

O proprietário determinou:

> "quero tudo no repo sempre. os chats sempre tem que subir no repo, senao sera trabalho perdido"

A diretriz estabelece que o trabalho do projeto não deve permanecer exclusivamente no histórico de conversas. O repositório GitHub é o registro persistente e a fonte de continuidade do CODEX-HNK.

## 2. Regra operacional

A partir desta decisão, toda conversa que contenha trabalho do CODEX-HNK deve ter seu conteúdo de projeto registrado em `docs/governance/chat-history/`. O registro deve preservar, de forma fiel e rastreável:

- solicitações e objetivos do proprietário;
- análises e evidências consultadas;
- propostas apresentadas, inclusive quando ainda não aprovadas;
- decisões, aprovações, rejeições e instruções explícitas;
- alterações realizadas, arquivos afetados e commits;
- pendências, limitações, riscos e próximos passos;
- distinção entre conteúdo proposto, aprovado, implementado, testado e publicado.

Não converter proposta em decisão aprovada. Não registrar como concluída uma ação que não foi executada e confirmada.

## 3. Atualização dos documentos oficiais

Quando a conversa alterar uma decisão, regra, arquitetura, taxonomia, modelo, estado de tarefa ou procedimento, além do registro cronológico do chat, atualizar o documento normativo ou técnico correspondente e o índice central de decisões, quando aplicável.

O registro de chat é histórico e não substitui os documentos normativos. Em caso de divergência, a decisão formal vigente e os documentos oficiais versionados prevalecem; a divergência deve ser registrada e reconciliada, nunca apagada silenciosamente.

## 4. Ciclo obrigatório de publicação

1. Consultar o estado atual do repositório e os registros anteriores relevantes.
2. Desenvolver o trabalho na conversa.
3. Consolidar o conteúdo da conversa em um registro de histórico antes de encerrar a etapa ou mudar de assunto.
4. Atualizar documentos oficiais afetados.
5. Publicar no repositório.
6. Verificar os arquivos publicados e confirmar ao proprietário os caminhos, links e commit.
7. Se a publicação falhar, declarar claramente que o trabalho ainda não está persistido e manter a etapa aberta.

Uma etapa não será descrita como "registrada no repositório" ou "concluída" sem confirmação de commit.

## 5. Fidelidade, limites e proteção de dados

O registro deve ser suficientemente completo para permitir continuidade sem depender do chat original. Não inventar transcrições nem afirmar que uma exportação integral foi preservada quando o conteúdo não estiver disponível para recuperação.

Antes de publicar, remover ou mascarar credenciais, tokens, senhas, chaves privadas e outros segredos. Dados pessoais sensíveis, conteúdo privado não necessário ao projeto e informações de terceiros devem ser minimizados ou redigidos. Essa proteção não autoriza apagar decisões ou conteúdo técnico do projeto; quando uma parte precisar ser omitida, registrar que houve redação e por quê.

A diretriz não autoriza escrever nos repositórios independentes da Bíblia HNK-MAV ou HNK-KODE. Permanecem vigentes as fronteiras de repositório e as decisões de somente leitura já aprovadas.

## 6. Limite de automação

A publicação depende das ferramentas e permissões disponíveis na sessão. Não há garantia de sincronização invisível, contínua ou automática de cada mensagem em tempo real. O compromisso operacional é consolidar e publicar o registro de cada conversa/etapa enquanto houver acesso e capacidade de escrita; nunca alegar sincronização automática que não ocorreu.

Se uma conversa for interrompida antes da publicação, a primeira ação na retomada será reconstruir o registro a partir do conteúdo disponível e publicá-lo antes de avançar.

## 7. Efeito sobre o fluxo de trabalho

A publicação no repositório passa a ser um gate de continuidade. Aprovação do proprietário continua sendo necessária para conteúdo normativo, doutrinário ou editorial conforme as regras existentes. A presente diretriz autoriza registrar a conversa e o processo; não transforma automaticamente propostas em conteúdo aprovado nem autoriza práticas, alterações canônicas ou escrita em repositórios protegidos.

## 8. Próxima ação

Aplicar este procedimento imediatamente à etapa M4 do modelo de registro de pesquisa HNK: manter a proposta como pendente de aprovação, registrar a decisão de persistência e, após aprovação de M4, publicar seus documentos e o respectivo histórico no mesmo ciclo.
