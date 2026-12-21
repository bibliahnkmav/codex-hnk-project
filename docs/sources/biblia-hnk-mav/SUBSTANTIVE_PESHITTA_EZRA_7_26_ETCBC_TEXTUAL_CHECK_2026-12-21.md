# 28ª rodada — Conferência textual eletrônica da Peshitta em Esdras 7:25–26

- **Data:** 2026-12-21
- **Repositório-fonte consultado:** `bibliahnkmav/biblia-hnk-mav`
- **HEAD da fonte observado nesta rodada:** `194907c5a8a445c7b87179f3d50aff4e9b3681c5`
- **Arquivos HNK-MAV consultados:** `EXTRACAO_LEXICAL_ARAMEU_BIBLICO_PILOTO_DANIEL_ESDRAS.md` (blob `7a9dd38eb1d3e9be78a97bc48c2968d9e147a42e`) e `INDICE_LEXICAL_ARAMAICO_BIBLICO_GRACA_SALVADORA.md` (blob `7aeac27f722890391843467125bea0124d52405f`).
- **Limite de escrita:** nenhuma alteração no repositório-fonte Bíblia HNK-MAV.

## 1. Objetivo

Dar seguimento à pendência da 27ª rodada: conferir diretamente a transcrição eletrônica pública da Peshitta de Esdras 7:26, identificar sua estrutura de proveniência e avaliar o alcance real da leitura siríaca `ܠܚܝ̈ܐ` registrada no material HNK-MAV.

## 2. Resultado da conferência direta no ETCBC/Peshitta

Foram consultados os arquivos do repositório público `ETCBC/peshitta`:

- `plain/0.1/Ezra.txt`, blob `23b901d6f88d035edacd931c5fa05fcde860c981`;
- `plain/0.2/Ezra.txt`, blob `318390966773092b323a0f24f41da486f66db24d`;
- `source/0.1/Ezra`, blob `1646dfa3d6aabe3a0f996e9d393a2d6e3c5e7994`;
- `source/0.2/Ezra`, blob `fdf0002bd2f29bd55336bea97052c83f556e0823`;
- documentação `docs/about.md`, blob `29fcf50b525bba91728bbe72933bc89983187837`.

**Achado textual:** a transcrição Text-Fabric `plain/0.2/Ezra.txt`, em Esdras 7:26, contém a sequência correspondente a “se para morte, se para vida, se para perda/confisco de bens, e se para casa dos presos”. O arquivo de origem WIT `source/0.2/Ezra`, na marca `%verse 7,26`, confirma a sequência transliterada: `... >N LMWT> W>N LXJ"> W>N LXWSRN> DNK"S> W>N LBJT >SJR">`. Assim, a ocorrência de `ܠܚܝ̈ܐ` não depende apenas da página Patristica ou de uma transcrição isolada reproduzida no manuscrito HNK-MAV: ela está presente também na linha de Esdras 7:26 do corpus eletrônico ETCBC consultado.

A forma siríaca registrada corresponde morfologicamente a `ܠـ` + `ܚܝ̈ܐ`: preposição “a/para” seguida do substantivo plural `ḥayyē`, “vida”. O léxico siríaco de Jennings, reproduzido em Apostolic Codex, registra `ܚܰܝ̈ܶܐ` como “life, salvation”; o glossário do curso de siríaco clássico da Freie Universität Berlin também registra `ḥayyē` como “life”. Essas fontes sustentam o valor lexical básico “vida”, mas não resolvem por si mesmas o sentido contextual da sanção nessa passagem.

**Conclusão lexical limitada:** a leitura não deve ser traduzida automaticamente como “banimento”, “exílio” ou “punição corporal”. “Para a vida” é uma glosa literal provisória da expressão siríaca disponível. A sequência é semanticamente inesperada como categoria autônoma de sanção, mas não há base suficiente nesta rodada para corrigi-la, harmonizá-la ou propor que signifique “prisão perpétua”. A relação sintática e a história textual da leitura permanecem abertas.

## 3. Diferença entre os dados ETCBC 0.1 e 0.2

A comparação dos dois arquivos eletrônicos mostra diferenças de transcrição também no próprio versículo:

- Em `plain/0.1/Ezra.txt`, a primeira ocorrência de “lei” aparece com a forma transcrita `ܡܘܣܐ`, enquanto em `plain/0.2/Ezra.txt` aparece `ܢܡܘܣܐ`.
- Na segunda ocorrência, a versão 0.1 registra forma com sufixo (`ܢܡܘܣܗ`), enquanto a versão 0.2 registra `ܢܡܘܣܐ`.
- A sequência da segunda sanção, `ܠܚܝ̈ܐ`, está presente nas duas versões.

Essas diferenças devem ser classificadas como **diferenças entre versões dos dados/transcrições eletrônicas do ETCBC**, não como variantes manuscritas demonstradas. A documentação do repositório explica que os arquivos-fonte foram obtidos por OCR de uma edição impressa e depois convertidos para Text-Fabric; o projeto também informa que o programa e os dados podem receber modificações. Sem cotejo das páginas impressas e do aparato, não é possível determinar se cada diferença decorre de correção de OCR, normalização editorial ou outra decisão de transcrição.

## 4. Proveniência: o que foi e o que não foi estabelecido

A documentação ETCBC declara que:

1. para livros já publicados na série `Vetus Testamentum Syriace`, o texto eletrônico reproduz o texto principal da edição;
2. para livros ainda não publicados na série, é usado o texto do Codex Ambrosianus;
3. os arquivos-fonte eletrônicos foram obtidos por OCR da edição impressa `The Old Testament in Syriac according to the Peshitta version`, publicada pela Brill em 1987;
4. o aparato crítico impresso da edição não está incluído no repositório ETCBC;
5. a edição eletrônica com aparato completo foi publicada em Brill Peshitta Online.

A entrada Syriaca.org para Ezra identifica o Electronic Peshitta Text de Ezra como baseado em Milan, Ambrosian Library B.21 Inf. Isso dá suporte à proveniência declarada para o registro eletrônico de Ezra. Contudo, não foi possível nesta rodada abrir e colacionar a imagem do manuscrito B.21 Inf. no fólio específico de Esdras 7:26, nem acessar o aparato de Esdras no Brill Peshitta Online. Também não foi identificada a cadeia editorial completa da transcrição Patristica. Portanto, não se afirma que as três plataformas sejam testemunhos independentes ou que a forma seja confirmada diretamente por uma leitura paleográfica do códice.

## 5. Direitos e uso dos dados

O README/documentação do ETCBC declara licença CC BY-NC 4.0 para o texto simples e a conversão Text-Fabric. O aparato da edição impressa é protegido por direitos da Brill e não está incluído no repositório. A consulta e a citação devem preservar atribuição e restrição não comercial; a reprodução do aparato não está autorizada por essa licença.

## 6. Relação com o texto aramaico massorético

A leitura siríaca pertence a uma tradição de tradução distinta do aramaico bíblico de Esdras. O aramaico massorético apresenta a segunda categoria de sanção em discussão como `לִשְׁרֹשִׁי` (com debate sobre banimento/exílio ou punição corporal); a Peshitta eletrônica consultada apresenta `ܠܚܝ̈ܐ`. São dados que devem permanecer em colunas separadas. A Peshitta não pode ser retrovertida para substituir o texto massorético, e a leitura siríaca não resolve a disputa sem aparato, testemunhos manuscritos e análise filológica própria.

## 7. Estado das pendências

| Questão | Resultado desta rodada |
|---|---|
| Presença de `ܠܚܝ̈ܐ` no ETCBC Ezra 7:26 | Confirmada nos dados 0.1 e 0.2 |
| Sequência siríaca no arquivo WIT de origem 0.2 | Confirmada |
| Glosa lexical básica “vida” | Sustentada por léxicos/glossários siríacos; contexto não resolvido |
| Diferenças ETCBC 0.1/0.2 | Confirmadas como diferenças de dados; causa exata não determinada |
| Base declarada do Electronic Peshitta Text de Ezra | B.21 Inf. conforme Syriaca.org |
| Colação paleográfica direta do B.21 Inf. em 7:26 | Não realizada |
| Aparato crítico de Esdras no Brill Peshitta Online | Não acessado |
| Identidade editorial da transcrição Patristica | Não estabelecida |
| Segunda sanção do aramaico massorético | Continua indeterminada |

## 8. Fontes consultadas

- ETCBC/Peshitta, `plain/0.1/Ezra.txt`: https://github.com/ETCBC/peshitta/blob/master/plain/0.1/Ezra.txt
- ETCBC/Peshitta, `plain/0.2/Ezra.txt`: https://github.com/ETCBC/peshitta/blob/master/plain/0.2/Ezra.txt
- ETCBC/Peshitta, `source/0.2/Ezra`: https://github.com/ETCBC/peshitta/blob/master/source/0.2/Ezra
- ETCBC/Peshitta, documentação de proveniência, edição e licença: https://github.com/ETCBC/peshitta/blob/master/docs/about.md
- Syriaca.org, “Ezra (Peshitta version)”: https://syriaca.org/work/15
- Brill, Peshitta Online: https://scholarlyeditions.brill.com/peso/
- GEDSH, “Peshitta”: https://gedsh.bethmardutho.org/Peshitta
- Apostolic Codex, *Lexicon to the Syriac New Testament*, entrada `ܚܰܝ̈ܶܐ`: https://apostoliccodex.com/library/dictionary/syriac-lexicon/hh/hh
- Classical Syriac Course Book, glossário: https://refubium.fu-berlin.de/bitstream/handle/fub188/24490/Classical_Syriac_Course_Book_3-2019.pdf?isAllowed=y&sequence=3

## 9. Conclusão

A 28ª rodada avança a evidência: `ܠܚܝ̈ܐ` em Esdras 7:26 está confirmada diretamente nos arquivos eletrônicos ETCBC 0.1 e 0.2 e no arquivo WIT de origem 0.2; a glosa lexical básica é “para a vida”. Isso não equivale à confirmação paleográfica no Codex Ambrosianus, nem ao exame do aparato crítico. A leitura deve ser registrada como dado da tradição siríaca eletrônica, sem harmonização com o aramaico massorético. A segunda sanção em Esdras 7:26 permanece indeterminada.

Nenhum texto canônico foi alterado, nenhum estudo TE/TD/FE foi iniciado ou aprovado e nenhuma escrita foi feita no repositório-fonte Bíblia HNK-MAV.
