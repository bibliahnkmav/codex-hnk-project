# CODEX — Direção de Produto: evolução utilizável Day por Day V0

**Status:** diretriz de produto aprovada pelo responsável do projeto; registro documental sujeito a revisão via PR.  
**Data:** 2026-12-18  
**Escopo:** evolução incremental do CODEX para uma plataforma realmente utilizável, usando o Day 1 como primeira unidade de validação.

## 1. Objetivo central

O objetivo atual do projeto é tornar o CODEX utilizável progressivamente, Day por Day. Cada Day será desenvolvido, integrado, validado e melhorado como uma experiência real de uso, até que o conjunto forme um CODEX utilizável.

O projeto não deve ficar restrito à documentação, arquitetura ou protótipos técnicos. O resultado esperado é uma aplicação que o usuário consiga acessar e utilizar de verdade.

## 2. Preservação do trabalho existente

A evolução é incremental e preservadora. Não recomeçar do zero nem descartar decisões, arquitetura, código, documentação, pesquisas, auditorias ou funcionalidades já construídas.

Antes de substituir ou reformular uma estrutura existente:
- identificar sua finalidade e dependências;
- verificar se está implementada, documentada, testada ou apenas planejada;
- explicar o motivo da mudança;
- preservar compatibilidade sempre que possível;
- registrar migrações e decisões arquiteturais;
- manter os fluxos existentes dos Days funcionando.

Uma reformulação pode ser necessária, mas deve ser fundamentada em evidência, necessidade de uso, teste ou avaliação prática — não em preferência estética isolada.

## 3. Day 1 como primeiro ciclo completo e referência

O Day 1 será a primeira unidade de ponta a ponta para avaliar, reformular, melhorar e, se houver justificativa, ampliar o modelo de práticas Days do CODEX.

Ele deve ser usado para descobrir o que o modelo atual faz bem, onde dificulta o uso real e quais capacidades faltam. O trabalho poderá envolver experiência do usuário, fluxo pedagógico/espiritual, componentes, motor, conteúdo, acessibilidade, persistência, segurança, publicação e observabilidade — respeitando os limites de privacidade e direitos.

Qualquer ampliação do modelo deverá ser justificada por uma necessidade concreta, documentada e validada. O Day 1 é uma base de aprendizagem para os próximos Days, não uma licença para alterar indiscriminadamente todo o sistema.

## 4. Ciclo de entrega para cada Day

Cada Day deve seguir um ciclo rastreável:

1. **Auditar:** entender o estado atual, arquivos, dependências, decisões, conteúdo e comportamento existente.
2. **Definir o resultado utilizável:** descrever o que a pessoa deverá conseguir fazer, desde a entrada até a conclusão.
3. **Projetar e preservar:** reutilizar componentes e arquitetura existentes; propor mudanças somente com justificativa.
4. **Implementar:** construir a experiência real, não apenas telas demonstrativas ou documentação.
5. **Validar tecnicamente:** executar testes, verificações de tipos, build, regressões dos Days anteriores e verificações relevantes de acessibilidade, privacidade e segurança.
6. **Validar como produto:** percorrer o fluxo em ambiente acessível e confirmar que ele pode ser usado por uma pessoa.
7. **Entregar e explicar:** registrar o que foi feito, o que significa na prática, limitações, evidências, progresso e próximo passo em linguagem clara.
8. **Aprender e repetir:** incorporar feedback real antes de avançar para a próxima unidade ou consolidar melhorias transversais.

## 5. Avaliação prática real do Day 1 pelo usuário

O Day 1 só será declarado finalizado depois de uma avaliação prática real conduzida pelo usuário como usuário da experiência.

Após a entrega de uma versão candidata completa e acessível, o usuário percorrerá o Day 1 e relatará o que deve:
- ser mantido;
- ser alterado;
- ser melhorado;
- ser removido, quando houver motivo;
- ser acrescentado, quando houver necessidade comprovada.

Esse retorno será tratado como evidência de produto. Cada item deverá ser registrado, analisado e classificado como correção, melhoria, ampliação ou preferência. Alterações serão priorizadas e implementadas sem perder funcionalidades e decisões válidas já existentes.

Não declarar o Day 1 aprovado pelo usuário antes de essa avaliação acontecer e seus pontos relevantes serem tratados ou explicitamente aceitos como pendências.

## 6. Critérios mínimos para considerar um Day utilizável

Um Day não é considerado concluído apenas porque existe no repositório ou porque a rota abre. A definição de pronto exige, conforme o escopo daquele Day:

- experiência acessível por uma aplicação publicada ou ambiente de avaliação claramente indicado;
- fluxo completo de entrada, execução, avanço e conclusão;
- conteúdo e recursos corretos, aprovados e com direitos de uso confirmados;
- estado e progresso coerentes com as regras do CODEX;
- ausência de regressões nos Days e fluxos já existentes;
- testes e validações executados, com resultados registrados;
- comportamento de privacidade e segurança compatível com os dados tratados;
- avaliação prática do usuário e registro do feedback;
- documentação de operação e limitações conhecidas.

Se algum requisito não se aplicar, registrar a justificativa. Se estiver pendente, classificar o Day como em desenvolvimento, não como concluído.

## 7. Evolução do modelo CODEX Days

O Day 1 poderá revelar necessidades para reformular ou ampliar o modelo de práticas Days. As mudanças devem ser avaliadas em três níveis:

1. **Local ao Day:** melhoria que só faz sentido para aquela experiência.
2. **Transversal:** melhoria que beneficia vários Days e pode ser incorporada ao modelo comum.
3. **Estrutural:** mudança no motor, contratos, catálogo, dados, navegação ou arquitetura.

Antes de adotar uma mudança transversal ou estrutural, analisar impacto nos Days existentes, compatibilidade, migração, testes e reversibilidade. Não criar motores paralelos quando o runtime compartilhado existente puder ser evoluído com segurança.

## 8. Integridade editorial, direitos e privacidade

Esta diretriz não remove as proteções já estabelecidas:
- manter separados os modelos Teológico-Espiritual, Terapêutico-Devocional e Focado para Espiritualidade, com o estudo Teológico-Espiritual como fundamento;
- não publicar conteúdo bíblico ou estudos sem aprovação editorial e autorização de direitos necessária;
- não confundir conteúdo cristão bíblico com estudos kardecistas ou outros domínios;
- não armazenar diários ou reflexões privadas de forma persistente antes de existirem controles adequados de identidade, criptografia, recuperação, perda e exclusão;
- não introduzir telemetria, processamento remoto ou execução de agentes sem decisão e avaliação explícitas;
- preservar a separação entre práticas genéricas e progressão canônica dos Days até que uma mudança seja justificada e aprovada.

## 9. Relatório obrigatório ao final de cada entrega

Cada entrega deverá terminar com um resumo em linguagem acessível, contendo:

1. **O que foi feito:** alterações concretas e links para PRs, commits ou documentação.
2. **O que isso significa na prática:** o que agora é possível fazer e o que ainda não é.
3. **Validação:** o que foi realmente testado, com resultado; o que não foi testado deve ser dito claramente.
4. **Estado da entrega:** proposta, em revisão, implementada, testada, publicada ou aprovada pelo usuário — sem misturar essas etapas.
5. **Progresso:** quadro curto dos principais marcos, indicando concluído, em andamento e pendente.
6. **Próximo passo:** uma ação prioritária, concreta e compreensível.

Evitar percentuais arbitrários. Se um percentual for usado, explicar sua base de cálculo. Progresso documental, implementação, validação técnica e prontidão para uso devem ser mostrados separadamente.

## 10. Regra de continuidade

Após a avaliação e aprovação final do Day 1, usar as lições e melhorias validadas para estabelecer o padrão de desenvolvimento do Day 2. Repetir o ciclo, mantendo a integridade dos Days anteriores e aprimorando o CODEX gradualmente.

**Princípio orientador:** construir um CODEX utilizável, um Day de cada vez, preservando o que já foi conquistado e aprendendo com o uso real.