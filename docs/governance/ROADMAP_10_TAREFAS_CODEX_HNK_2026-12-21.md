# CODEX-HNK — Roteiro de 10 tarefas prioritárias

- **Data:** 2026-12-21
- **Repositório:** `bibliahnkmav/codex-hnk-project`
- **Status:** ROTEIRO APROVADO PELO PROPRIETÁRIO (AS, 2026-12-21)
- **Escopo:** exclusivamente CODEX-HNK.
- **Regra:** nenhuma tarefa deste roteiro autoriza alterações em repositórios de projetos independentes.

## Regra de fronteira registrada nesta conversa

O proprietário determinou que o projeto Bíblia HNK-MAV é independente e que atividades, produção editorial, estudos, decisões ou manutenção desse projeto não serão executados no CODEX-HNK nem por meio dele. O repositório independente da Bíblia também não será alterado pelo CODEX-HNK. Esta regra limita o escopo deste roteiro; não cria tarefa de integração ou transferência de conteúdo.

## As 10 tarefas propostas

### 1. Higienizar a fronteira de escopo do repositório CODEX-HNK
**Objetivo:** auditar os arquivos e registros já existentes que tratam de projetos externos fora do escopo CODEX-HNK, identificar materiais que não deveriam estar neste repositório e propor sua retirada ou realocação sem tocar nos repositórios de origem.  
**Entregável:** inventário de arquivos, decisão de destino e plano de limpeza com preservação de histórico.  
**Critério de conclusão:** nenhum trabalho editorial ou operacional de projeto externo permanece sendo desenvolvido no CODEX-HNK; alterações destrutivas só após aprovação específica.

**Estado em 2026-12-21:** EM ANDAMENTO. A auditoria direcionada e a remediação aprovada de documentos, Product Brief, First Journey, Portal, catálogo e contratos foram executadas. A validação automatizada do catálogo e da rota Portal passou. Permanecem pendentes a varredura integral de todos os blobs do monorepo e a classificação de quatro arquivos MAV ambíguos; referências genéricas a Salmos em contratos Day foram preservadas por não apresentarem vínculo HNK-MAV e aguardam eventual decisão específica. A tarefa 01 não está encerrada e a tarefa 02 não deve começar antes da conclusão formal.

### 2. Completar a recuperação e sincronização do histórico de conversas
**Objetivo:** revisar os chats disponíveis do projeto, confrontar cada decisão, proposta, aprovação, pendência e execução com os registros do repositório.  
**Entregáveis:** índice de chats, registros individuais por conversa, matriz chat → decisão/arquivo/issue/commit e lista de lacunas.  
**Critério de conclusão:** todo chat acessível foi inventariado; conversas não disponibilizadas integralmente ficam explicitamente marcadas como lacuna, sem reconstrução inventada.

### 3. Consolidar a governança e avaliar a evolução arquitetural V2
**Objetivo:** manter Constituição de Lucidez, mapa de autoridade, política de evidências, estados epistemológicos e registro de decisões coerentes; avaliar a proposta de arquitetura autoral CODEX-HNK V2 recuperada de conversa anterior.
**Escopo da proposta V2 a avaliar:** fundamentos HNK; matriz de cinco operações × cinco níveis inspirada estruturalmente no Liber KKK; vertentes e sistemas de conhecimento; matriz de compatibilidade teológica/espiritual; prioridade inicial de estudo de Evocação e Invocação; agentes HNK e dimensão astral-virtual. A matriz 5×5 e os demais elementos permanecem PROPOSTA, não cânone aprovado.
**Entregáveis:** índice central de decisões, glossário de estados, matriz de autoridade por domínio e dossiê de decisão da arquitetura V2.
**Critério de conclusão:** decisões aprovadas, propostas, implementadas, testadas, liberadas, adiadas e rejeitadas aparecem claramente separadas e rastreáveis; nenhuma proposta arquitetural é promovida sem AS explícito.

### 4. Auditar e estabilizar o núcleo canônico e os contratos
**Objetivo:** revisar contratos, schemas, registries, provenance, evidence, canon resolver, Lucidity e limites entre fonte, hipótese, evidência, decisão humana e cânone.  
**Entregáveis:** matriz de integridade dos contratos, dependências, incompatibilidades, testes existentes e lacunas.  
**Critério de conclusão:** contratos críticos têm versão, responsável, consumidores, validação automatizada e política de mudança documentados.

### 5. Fechar a arquitetura de linguagem, símbolos e correspondências
**Objetivo:** revisar HNK-KODE como projeto conectado e independente, além dos contratos de glifos, fonemas, correspondências, identidade visual e semântica que pertencem ao CODEX-HNK.  
**Entregáveis:** mapa de interfaces e responsabilidades, inventário de correspondências e plano de compatibilidade versionada.  
**Critério de conclusão:** o CODEX define apenas suas interfaces e autoridade; responsabilidades internas do HNK-KODE permanecem no projeto próprio.

### 6. Concluir a incubação e a revisão da vertente Espírita/Kardecista
**Objetivo:** revisar o charter, política de fontes, mapa doutrinário, registro de conceitos, dependências e questões reservadas ao proprietário, sem promover automaticamente drafts a cânone.  
**Entregáveis:** revisão documental com proveniência, matriz de questões pendentes e propostas de decisão explícitas.  
**Critério de conclusão:** cada ponto tem fonte, status e autoridade definidos; nenhuma decisão doutrinária é presumida a partir de texto reconstruído ou material publicado.

### 7. Validar o corpus kardecista e sua proveniência textual
**Objetivo:** avançar na verificação das cinco obras da Codificação, confrontando edições, originais franceses, traduções, bibliografia, variantes e referências de capítulo/item/questão.  
**Entregáveis:** matriz obra/edição/testemunho, registro de variantes e relatório de referências verificadas e pendentes.  
**Critério de conclusão:** afirmações e sínteses ficam ligadas a fontes identificáveis; divergências e incertezas permanecem visíveis.

### 8. Finalizar a especificação de produto do HNK Practice e do Portal
**Objetivo:** transformar os documentos de produto ainda em Draft em uma especificação revisável, independente de conteúdo de projetos externos, e definir uma primeira experiência de ponta a ponta.  
**Entregáveis:** Product Brief, jornada inicial, critérios de acessibilidade, privacidade, navegação, duração flexível e encerramento.  
**Critério de conclusão:** o proprietário aprova o escopo e os critérios antes da implementação; nenhum conteúdo externo é incorporado sem autorização própria.

### 9. Implementar a base técnica de execução e continuidade
**Objetivo:** integrar o catálogo versionado ao QuestRuntime existente, implementar o adaptador IndexedDB genérico para QuestSnapshotStore e definir exportação/importação versionada de progresso não íntimo.  
**Entregáveis:** implementação, migrações, tratamento de quota/corrupção/concorrência, retomada e testes.  
**Critério de conclusão:** não existe segundo runtime; reflexões privadas continuam fora da persistência até que os gates do Vault sejam aprovados.

### 10. Executar QA completo e preparar a liberação controlada
**Objetivo:** validar tipos, build, testes unitários, integração, browser E2E, regressões, acessibilidade, privacidade, segurança e comportamento offline somente nos fluxos efetivamente testados.  
**Entregáveis:** relatório por commit, comandos, ambiente, logs, resultados, defeitos, gates de release e plano de implantação.  
**Critério de conclusão:** nenhuma capacidade é declarada pronta por inferência; aprovação, implementação, teste, implantação e operação permanecem estados distintos.

## Ordem recomendada de execução

1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10.

As tarefas 6 e 7 podem avançar em paralelo após a governança e a proveniência estarem estabilizadas. A implementação de produto e runtime deve respeitar os gates das tarefas anteriores.

## Regras de execução

- Este roteiro é uma proposta e não está aprovado automaticamente por sua publicação.
- **AS** significa aprovação da etapa apresentada e autorização para avançar à próxima.
- **MS** significa MERGED, quando houver uma operação de merge autorizada.
- A preferência vigente é publicar diretamente em `main` quando houver autorização para a mudança específica; não abrir PR por padrão.
- Nenhum status será promovido sem evidência.
- Cada conversa material deve receber registro próprio e ser indexada.
- Não registrar segredos, credenciais, dados pessoais sensíveis ou conteúdo privado desnecessário.
