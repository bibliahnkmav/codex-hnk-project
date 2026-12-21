# SEFER YEṢIRAH — STAGE XXII: RUNBOOK DE VALIDAÇÃO DE ACESSO ÀS FONTES

**ID:** HNK-YETZIRAH-LOCUS-43-ACCESS-VALIDATION-RUNBOOK-STAGE-XXII-001  
**Estado:** PROCEDIMENTO PREPARADO; NENHUMA NOVA AQUISIÇÃO OU LEITURA DECLARADA  
**Base:** Etapas XVIII–XXI do CODEX-HNK  
**Alvo:** converter as rotas identificadas na Etapa XXI em tentativas verificáveis de acesso, com critérios objetivos de sucesso, falha e escalonamento.

---

## 1. Objetivo e limite

Esta etapa não repete o inventário bibliográfico nem presume que um link público equivale a um documento recebido. Ela define uma sequência de testes reproduzível para cada rota, o que deve ser registrado e quando interromper uma tentativa.

**Estado factual de partida:** a Etapa XXI identificou rotas para Bar-Asher (2023) e Hayman (2004), mas não confirmou a obtenção integral de nenhum dos dois conteúdos. Esta etapa não declara que qualquer teste adicional foi executado.

Não enviar mensagens, fazer compras, autenticar-se em contas de terceiros, solicitar acesso em nome do usuário ou aceitar termos em nome dele. Essas ações dependem de iniciativa e autorização próprias do usuário.

## 2. Ordem de execução

### Prioridade 1 — Bar-Asher (2023), rota institucional

Referência: Avishai Bar-Asher, “‘ספר יצירה’ בנוסחו הקדום”, *Tarbiz* 89(2) (2023), pp. 231–323.

1. Abrir o registro institucional: https://cris.iucc.ac.il/en/publications/ספר-יצירה-בנוסחו-הקדום/
2. Seguir o link de documento hospedado no domínio da Universidade Hebraica: https://jstudies.huji.ac.il/sites/default/files/jstudies/files/tarbiz_-_8902_-_book.pdf
3. Verificar se a resposta é efetivamente um PDF e se o arquivo pode ser salvo/consultado por via pública regular.
4. Se houver arquivo, registrar nome, tamanho, formato, data, URL final e SHA-256.
5. Confirmar se o arquivo contém o artigo completo e a paginação impressa 231–323.
6. Conferir visualmente pp. 245–249, incluindo notas, margens, cabeçalhos, siglas e contexto.
7. Se a rota falhar ou exigir autenticação, registrar a mensagem/condição observada e passar à rota alternativa; não contornar controles.

### Prioridade 2 — Bar-Asher (2023), rotas alternativas

- Academia.edu: https://www.academia.edu/106463330/_The_Earliest_Extant_Version_of_Sefer_Ye%E1%B9%A3irah_Tarbiz_A_Quarterly_for_Jewish_Studies_89_2023_231_323
- JSTOR: https://www.jstor.org/stable/27254848

Distinguir página bibliográfica, indicação de download, prévia parcial e acesso real ao texto integral. Uma indicação de download não é recebimento. Se houver cadastro, paywall ou permissão institucional, interromper no limite normal e registrar o requisito.

### Prioridade 3 — Hayman (2004), aquisição/consulta legítima

Referência: A. Peter Hayman, *Sefer Yeṣira: Edition, Translation and Text-Critical Commentary*, Texts and Studies in Ancient Judaism 104, Mohr Siebeck, 2004; e-book inalterado de 2020.

- Editora: https://www.mohrsiebeck.com/en/book/sefer-yesira-9783161587955/
- DOI: https://doi.org/10.1628/978-3-16-158795-5
- Google Books: https://books.google.com/books?id=6KLCzQEACAAJ
- Open Library: https://openlibrary.org/books/OL21100927M/Sefer_Ye%E1%B9%A3ira

Priorizar compra autorizada ou consulta bibliotecária. A aquisição só satisfaz o requisito crítico se incluir as colunas sinóticas pertinentes ao §38, o aparato, a legenda das siglas, as convenções editoriais e o contexto. Um excerto sem aparato deve ser registrado como acesso parcial, não como pacote completo.

## 3. Registro obrigatório por tentativa

Criar uma entrada independente para cada URL ou canal efetivamente testado:

| Campo | Conteúdo exigido |
|---|---|
| ID da tentativa | Identificador único, por exemplo BAR-INST-01 |
| Fonte/pacote | BAR-2023 ou HAY-2004 |
| Data e hora | Data/hora real da tentativa, com fuso |
| URL inicial | Endereço efetivamente aberto |
| URL final | Endereço após redirecionamentos, se houver |
| Resultado HTTP/interface | Código ou mensagem observável, quando disponível |
| Tipo de acesso | Metadados, prévia, texto integral, arquivo obtido, bloqueado |
| Arquivo | Nome, formato e tamanho, somente se recebido |
| Integridade | SHA-256 calculado sobre o arquivo recebido |
| Cobertura | Páginas impressas e páginas PDF efetivamente presentes |
| Legibilidade | Texto, hebraico, notas, tabelas, aparato e imagens |
| Condições | Licença, termos, paywall ou restrição observada |
| Evidência | Captura/registro permitido ou referência verificável |
| Conclusão | Sucesso integral, sucesso parcial, falha ou pendente |

Não preencher retroativamente uma tentativa que não ocorreu. Não estimar código HTTP, tamanho, integridade ou cobertura.

## 4. Estados de decisão

1. **ROTA IDENTIFICADA:** endereço bibliográfico conhecido; nenhum conteúdo recebido.
2. **TENTATIVA REALIZADA:** houve abertura/teste, mas o conteúdo ainda não foi validado.
3. **ACESSO PARCIAL:** metadados, resumo ou páginas incompletas disponíveis.
4. **ARQUIVO RECEBIDO — NÃO VALIDADO:** arquivo real obtido, aguardando integridade e cobertura.
5. **ARQUIVO VALIDADO — LEITURA PENDENTE:** SHA-256, páginas e legibilidade conferidos.
6. **LEITURA DO LOCUS CONFERIDA:** páginas relevantes lidas visualmente, com notas e contexto.
7. **PACOTE CRÍTICO COMPLETO:** conteúdo necessário e aparato/siglas disponíveis para a tarefa definida.
8. **BLOQUEADO/INACESSÍVEL:** rota exige credencial, pagamento, permissão ou falha técnica; registrar a condição sem contorná-la.

Os estados são sequenciais apenas quando aplicáveis. Não saltar de ROTA IDENTIFICADA para ARQUIVO VALIDADO sem evidência de recebimento.

## 5. Critérios mínimos de suficiência

### Bar-Asher

O pacote não está pronto para colação até que:
- pp. 245–249 estejam presentes e visualmente legíveis;
- notas de rodapé e contexto imediato estejam completos;
- siglas dos testemunhos possam ser identificadas;
- a unidade hebraica seja alinhada por incipit/contexto;
- suplementos, reconstruções e normalizações do editor sejam distinguidos da leitura do testemunho.

### Hayman

O pacote não está pronto para colação até que:
- §38 esteja disponível nas colunas relevantes;
- aparato crítico e siglas estejam presentes;
- convenções editoriais e sinais de reconstrução sejam compreendidos;
- contexto necessário das unidades adjacentes esteja disponível.

Se qualquer requisito faltar, classificar como ACESSO PARCIAL e especificar a lacuna.

## 6. Depois da validação

Somente após a conferência:
1. atualizar o registro de evidências da Etapa XIX;
2. preservar o original recebido sem alterações;
3. calcular SHA-256 e registrar proveniência;
4. criar cópia de trabalho separada, se permitido;
5. produzir transcrição diplomática/visual com marcação de incertezas;
6. alinhar unidades por incipit e contexto, não por número isolado;
7. comparar leituras e aparato sem transformar reconstrução editorial em testemunho manuscrito;
8. abrir colação paleográfica somente quando houver imagens de manuscritos pertinentes e identificados.

A divergência do Livro 2 entre “Sete duplas” (p. 2) e “sete letras simples” (p. 58) permanece não resolvida até a identificação e conferência da fonte imediata utilizada pelo Livro 2, além da comparação crítica pertinente.

## 7. Integridade acadêmica e direitos

- Não contornar paywalls, autenticação, controles técnicos ou restrições de biblioteca.
- Não redistribuir PDFs protegidos nem presumir licença de reprodução.
- Não citar como lido um texto acessado apenas por metadados, resumo ou página de catálogo.
- Não inferir variantes a partir de traduções secundárias ou OCR isolado.
- Não atribuir a Bar-Asher consenso acadêmico: sua proposta sobre a relação entre as recensões deve continuar identificada como tese do autor.
- Não converter a falta de acesso em evidência contra uma leitura textual.

## 8. Impacto no corpus HNK

Esta etapa é exclusivamente operacional e documental. Não altera:
- Livro 1 ou Livro 2;
- transcrição ou tradução do *Sefer Yeṣirah*;
- Mandala ROOT;
- correspondências cosmológicas ou geométricas do HNK;
- cânon HNK-MAV.

**Conclusão:** o próximo avanço válido não é acrescentar outra hipótese textual, mas obter e validar fontes primárias/edições críticas por rotas legítimas. Até que isso aconteça, o locus 4.3 e a divergência do Livro 2 permanecem sob os limites de evidência já registrados.
