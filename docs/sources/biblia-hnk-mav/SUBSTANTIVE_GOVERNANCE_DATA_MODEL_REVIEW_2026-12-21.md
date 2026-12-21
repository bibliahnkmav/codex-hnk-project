# Oitava rodada de leitura substantiva — decisões de infraestrutura, status e modelo de dados HNK-MAV

- **Data:** 2026-12-21
- **Fonte:** `bibliahnkmav/biblia-hnk-mav`, branch `main`, consulta somente leitura.
- **Documentos lidos:** DEC-001 GitHub como fonte oficial; DEC-002 Markdown como formato canônico; política de backup/continuidade; status dos documentos; README do Banco Mestre; esquema conceitual e README do modelo de dados; complemento de quadros do Documento Mestre v1.0.
- **Limite:** leitura dos documentos identificados. O modelo de dados permanece conceitual; não foi implementado nem migrado integralmente.

## 1. DEC-001 — GitHub como fonte oficial

A decisão aprovada em 18/12/2026 estabelece o repositório `bibliahnkmav/biblia-hnk-mav` como fonte oficial, pública e versionada da Bíblia HNK-MAV e da documentação, estudos, referências, decisões e conteúdos do projeto. Sistemas futuros são camadas de apresentação que consomem o repositório; conteúdo deve permanecer legível e utilizável sem aplicativo.

Salvaguardas: preservar fontes e histórico; não inferir aprovação de minutas; verificar direitos/licenças e dados sensíveis; usar Issues/branches/PRs; merge técnico não substitui aprovação editorial.

**Implicação CODEX:** o CODEX pode referenciar o repositório como fonte oficial externa, mas não pode se tornar fonte de registro ou substituto. A integração modular deve sempre apontar para commit/blob do repositório bíblico.

## 2. DEC-002 — Markdown como formato canônico

A decisão aprovada estabelece Markdown como formato canônico de armazenamento, revisão, versionamento e publicação do conteúdo textual. DOCX não é obrigatório no repositório; quando conteúdo DOCX é incorporado, a conversão deve preservar conteúdo substantivo e organização documental relevante.

A conversão não pode resumir, corrigir, atualizar, harmonizar ou reescrever o conteúdo. Comentários editoriais e notas de conversão devem ficar separados. A conversão não implica aprovação nem autorização de publicação. Outros formatos são derivados do Markdown, salvo decisão documentada.

**Implicação CODEX:** para referências externas, guardar a URL/caminho e hash do Markdown canônico; não assumir que a cópia de um DOCX ou PDF seja a versão autoritativa. Quando o CODEX gerar adaptação, distingui-la da fonte e registrar a transformação.

## 3. Política de backup e continuidade

A política exige clones Git completos em pelo menos dois locais independentes, snapshots de Releases, testes periódicos de restauração, inventário com data/commit SHA e verificação de integridade, além de proibição de segredos/dados sensíveis no repositório.

**Implicação CODEX:** uma referência imutável ao commit da fonte é necessária, mas não substitui a política de backup da Bíblia HNK-MAV nem cria responsabilidade de backup do repositório-fonte para o CODEX.

## 4. Status dos documentos — divergência temporal identificada

O arquivo `STATUS_DOS_DOCUMENTOS.md` preserva distinções essenciais:
- PDD 15/12/2026 é fonte histórica aprovada; PDD 2.0 permanece EM_REVISAO.
- Documento Mestre v1.0 é histórico aprovado em seu escopo; Documento Mestre 2.0 permanece EM_REVISAO.
- Manual de Publicação 1.0 permanece EM_REVISAO.
- Plano Mestre é direção estratégica em consolidação, não aprovação automática.
- Banco Mestre integral de 300.526 bytes contém SRC-006 e não deve ser publicado/carregado sem revisão.
- Salmos 23 e 91 têm textos aprovados; estudos TE/TD/FE oficiais NÃO_INICIADOS.
- Guia Mestre GPT é orientação aprovada, não substitui normas específicas.

**Conflito de atualização:** a primeira linha da tabela ainda registra a especificação operacional TE/TD/FE como v0.1.1 EM_REVISAO. A DEC-2026-12-20-006 e a revisão consolidada posterior aprovam expressamente a especificação v0.1.2. Portanto, essa linha do quadro de status está desatualizada; o status atual deve ser lido pela DEC-006 e pelo relatório consolidado posterior. O CODEX não editará o repositório-fonte para corrigir essa divergência.

## 5. Banco Mestre — organização e modelo conceitual

O README do Banco Mestre lista Salmos 23 e 91 como textos consolidados e mantém arquivos separados para texto aprovado, histórico, notas de status e auditoria. Afirma expressamente que a existência de um arquivo na pasta não equivale a aprovação editorial.

O esquema conceitual distingue:
- **Passagem:** entidade com referência, tema, imagens, eixos, público/contextos, status, fontes e conteúdos relacionados.
- **Conteúdo:** item editorial individual com identidade permanente, tipo, modelo de estudo, versão, status, aprovação, fontes, autoria, histórico e relações.
- **Fonte:** registro de autor, edição, ano, URL/identificador, páginas, licença, localização, hash e observações.
- **Decisão:** registro de decisão, data, status, evidências e itens substituídos.

`content_id`, `version` e `status` são independentes. `content_type` identifica a natureza editorial; `study_model` classifica o modelo de estudo. FE-NA mantém `study_model: FOCADO_ESPIRITUALIDADE`, com `delivery_context: NA_RECOVERY` e `content_variant: FE-NA`; não cria quarto modelo-base.

A completude de estudos por passagem exige três registros independentes relacionados: TE, TD e FE. TE é matriz; TD e FE derivam dele. A obrigatoriedade é da coleção por passagem, não de cada registro individual conter três modelos.

O documento declara-se modelo conceitual inicial, não banco técnico definitivo nem banco implementado. A migração de IDs legados deve ser rastreável e não pode renomear em massa os identificadores existentes.

**Implicação CODEX:** os conceitos de identidade, versão, status, tipo, modelo de estudo, aprovação e proveniência são úteis para mapear um módulo bíblico. Não importar diretamente os IDs nem assumir equivalência de enumerações entre o Banco Mestre e o catálogo CODEX.

## 6. Complemento de quadros do Documento Mestre v1.0

O arquivo complementar documenta a imagem bíblica do esconderijo e a remissão à Tabela 6 do DOCX original. Ele declara que a Tabela 6 ocorre uma única vez no DOCX e está transposta no apêndice da transcrição principal; o complemento não a duplica.

Isso resolve a dúvida anterior sobre a cópia duplicada no complemento: a versão atual do arquivo complementar é uma remissão, não segunda transcrição. A auditoria de tabela e transcrição deve preservar a fonte primária e a nota de proveniência.

## 7. Recomendações para integração modular

1. O registro CODEX de cada fonte bíblica deve apontar ao repositório oficial, commit e blob SHA, sem se tornar fonte de registro.
2. Distinguir Markdown canônico de formatos derivados; registrar a fonte primária e eventuais conversões.
3. Mapear separadamente passagem, conteúdo, tipo editorial, modelo de estudo, versão, status, aprovação, fonte e decisão.
4. Não copiar IDs de conteúdo ou valores de status sem tabela de correspondência e decisão de compatibilidade.
5. Representar a cadeia TE → TD → FE e a variante FE-NA como contrato específico do módulo HNK-MAV, não como exigência universal de todos os domínios do CODEX.
6. Preservar o estado de não iniciado para estudos dos Salmos 23 e 91, mesmo que os textos bíblicos estejam aprovados.
7. Registrar a divergência temporal do quadro de status; usar DEC-006 e revisão consolidada como evidência mais recente para a especificação v0.1.2.

## 8. Conclusão

As decisões DEC-001/002 e o modelo conceitual dão base sólida para uma integração por referência imutável e metadados. O Banco Mestre organiza passagem e conteúdo como entidades distintas, com modelos de estudo e status próprios. O status documental atual tem uma linha desatualizada sobre a especificação TE/TD/FE, que deve ser tratada como conflito histórico. Nenhuma implementação de banco nem migração integral deve ser inferida.

Nenhuma alteração foi feita no repositório Bíblia HNK-MAV. A Tarefa 1 permanece EM ANDAMENTO.
