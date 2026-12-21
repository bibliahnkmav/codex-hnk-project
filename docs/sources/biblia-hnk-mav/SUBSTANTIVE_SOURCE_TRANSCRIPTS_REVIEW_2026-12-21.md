# Sexta rodada de leitura substantiva — fontes SRC e transcrições/reconciliações

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos lidos:** SRC-001 (estudo histórico do Salmo 91); SRC-005 (proposta de palestra/manuscrito); SRC-008 (discussão editorial sobre “esconderijo”); cópias reconciliadas SRC-005 e SRC-008; fechamento da auditoria SRC-001 a SRC-010; auditorias de integridade e estrutura das transcrições SRC-002 a SRC-010; classificação editorial das pendências SRC-003 e SRC-007.
- **Limite:** leitura das fontes e auditorias identificadas. Não é revisão integral de todos os SRC-001 a SRC-010, não valida exegese/teologia e não concede direitos de reprodução.

## 1. SRC-001 — estudo histórico do Salmo 91

O registro identifica o material como fonte histórica extraída do backup HNK-MAV, não como aprovação teológica/editorial. O DOCX original tinha 34.512 bytes e SHA-256 `aa5a3b688bca129404742ebcad60e311fa9c2043367ee9ad9ad0de38626b3d88`; o TXT extraído tinha 13.522 bytes e SHA-256 `af7bf5ea7544b5c1144048e245ce09052b94f53b20ce83486860225d206bf0cd`. A auditoria registra que o DOCX foi confirmado idêntico ao objeto no ZIP e que 130/130 parágrafos correspondem ao TXT após normalização.

O texto bíblico incluído no SRC-001 é uma versão anterior e difere do texto canônico atual em várias escolhas. O próprio arquivo determina que a transcrição não foi revisada exegética, bíblica ou editorialmente e que as relações com dependência química/NA/terapia não devem ser confundidas com o sentido exegético do Salmo 91.

**Tratamento CODEX:** fonte histórica de proveniência; não substituir o texto canônico atual nem promover o manuscrito antigo a TE/TD/FE. Qualquer aplicação terapêutica ou científica requer nova validação e fonte.

## 2. SRC-005 — manuscrito de pregação e sua cópia reconciliada

A auditoria de fechamento informa que a cópia em `main` foi restaurada para igualdade byte a byte com o original do ZIP após PR #77, blob SHA `9e2f6e266d91a7498f38f1b1fcd139818d0eb684`. O documento é uma proposta de palestra expositiva com manuscrito de até 20 minutos e foco em recuperação; a existência de conteúdo completo ou de uma cópia reconciliada não o torna estudo aprovado.

A auditoria registra que referências FileCite históricas foram preservadas, mas os destinos referenciados não foram revalidados como links funcionais. A revisão bíblica, terapêutica e editorial do manuscrito continua pendente.

**Tratamento CODEX:** preservar apenas metadados e referência; classificar como manuscrito/proposta histórica, não como modelo FE oficial. Não reutilizar afirmações clínicas ou de NA sem verificação de fontes.

## 3. SRC-008 — discussão editorial sobre a imagem do esconderijo

A auditoria de fechamento informa que a cópia na `main` foi restaurada para igualdade byte a byte com o original do ZIP após PR #75, blob SHA `93bb9b12f969f69772ea0230c347bcac474705b6`. O conteúdo registra uma discussão sobre a perda semântica ao substituir “habita no esconderijo” por “vive perto”, propondo preservar a imagem e acrescentar explicação.

O documento é discussão/proposta histórica, não decisão editorial isolada nem texto bíblico aprovado. Sua contribuição está refletida nos princípios editoriais posteriores, mas a conversa não deve ser tratada como fonte de aprovação independente.

**Tratamento CODEX:** referenciar como histórico de desenvolvimento de princípio editorial, com status de proposta histórica; a regra atual deve ser citada a partir do documento/decisão controlada que a formaliza.

## 4. SRC-006 — restrição de publicação

O fechamento documental informa que SRC-006 é um histórico de conversas em DOCX, com 474.333 bytes, 2.391 parágrafos não vazios e 18 tabelas. A auditoria estrutural não certifica que esteja livre de dados pessoais, informações sensíveis, material de terceiros ou conteúdo protegido. A publicação integral permanece restrita até revisão contextual de privacidade, terceiros e direitos.

**Tratamento CODEX:** não importar nem reproduzir o conteúdo integral; usar somente decisões e diretrizes extraídas de modo controlado, com proveniência e validação de status. A restrição é preventiva e não significa que todo o documento contenha dados sensíveis.

## 5. SRC-003 e SRC-007 — transcrições de DOCX

A auditoria registra:
- SRC-003 (Documento Mestre v1.0): DOCX original de 44.397 bytes, 95 parágrafos e 8 tabelas. A transcrição Markdown e o complemento representam as seções e quadros, mas há duplicação da Tabela 6 e uma síntese editorial acrescentada que deve ser distinguida da transcrição literal. A conferência de equivalência integral de todos os quadros permanece limitada.
- SRC-007 (PDD 15/12/2026): DOCX original de 40.248 bytes, 69 parágrafos e nenhuma tabela. As 12 seções estão representadas; a auditoria registra cobertura estrutural, mas não certifica equivalência literal integral caractere a caractere.

A auditoria de fechamento informa que 95/95 parágrafos do SRC-003 e 69/69 do SRC-007 foram localizados no TXT após normalização; isso é evidência dentro do escopo descrito, não equivalência de layout. O DOCX original permanece fonte primária.

**Tratamento CODEX:** manter transcrições como registros históricos com vínculo ao DOCX original e às limitações de conversão. Não tratar a transcrição como nova norma nem editar o conteúdo-fonte durante integração.

## 6. SRC-002, SRC-004, SRC-009 e SRC-010 — estado conhecido, leitura ainda parcial

O fechamento registra:
- SRC-002: planejamento de reunião/mensagem até 20 minutos; igualdade byte a byte com o original confirmada.
- SRC-004: discussão sobre integração Bíblia/NA/terapia; igualdade byte a byte confirmada; proposta histórica, sujeita à hierarquia posterior.
- SRC-009: discussão sobre compreensão e linguagem; cópia restaurada para igualdade byte a byte, mas proposta histórica.
- SRC-010: discussão sobre familiaridade bíblica; cópia restaurada para igualdade byte a byte, mas não é regra vigente por si só.

Esses quatro conteúdos não foram lidos integralmente nesta rodada. A classificação aqui deriva do fechamento/auditoria documental e não deve ser apresentada como leitura substantiva integral.

## 7. Banco Mestre completo e limites de migração

O fechamento identifica o Banco Mestre completo histórico como arquivo de 300.526 bytes, SHA-256 `9e66615e2b88d2488ae5bdda7d7f9660674245e528a24e4d8d2bdab52c4c423f`. As auditorias das seções 1–16 e anexos mapearam cobertura e divergências, mas não certificam migração integral desses bytes. O Banco Mestre permanece fonte histórica heterogênea e não deve ser promovido em bloco a norma vigente.

A decomposição exige status por unidade: transposto integralmente, já representado, parcialmente representado, divergente, pendente ou restrito. SRC-006 permanece fora da publicação integral.

## 8. Direitos e uso no CODEX

O fechamento documental trata os SRC como fontes preservadas e os seus estados como estados de migração documental, não aprovação editorial. O repositório não declara licença pública e o CONTRIBUTING restringe reprodução de material de terceiros. Portanto, a integração CODEX deve limitar-se neste estágio a metadados, hashes, proveniência, classificação e análises próprias. A reprodução integral de transcrições, manuscritos, textos ou fontes citadas depende de autorização aplicável e avaliação de direitos por componente.

## 9. Conclusão

1. SRC-001 é estudo histórico do Salmo 91, não estudo oficial atual.
2. SRC-005 é manuscrito/proposta de palestra; sua cópia reconciliada é fiel ao original, mas não aprovada como FE.
3. SRC-008 é discussão editorial histórica, não aprovação isolada.
4. SRC-006 permanece restrito.
5. SRC-003 e SRC-007 têm transcrições estruturalmente representadas, com limites documentais de equivalência.
6. O Banco Mestre histórico não foi migrado integralmente.
7. SRC-002, SRC-004, SRC-009 e SRC-010 ainda precisam de leitura integral para classificação substantiva.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV. A Tarefa 1 permanece EM ANDAMENTO.
