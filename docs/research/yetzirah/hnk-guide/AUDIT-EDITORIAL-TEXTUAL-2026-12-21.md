# Auditoria editorial e textual — Guia HNK das 22 letras

**Data:** 2026-12-21  
**Escopo:** README e 22 fichas em `docs/research/yetzirah/hnk-guide/`  
**Estado:** RELATÓRIO DE AUDITORIA — PROPOSTAS NÃO APLICADAS  
**Autoridade:** CODEX-HNK  
**Regra de preservação:** nenhuma ficha aprovada foi alterada nesta auditoria.

## 1. Resultado executivo

Foram examinados o índice e o conteúdo integral das 22 fichas. A arquitetura geral 3 Mães / 7 Duplas / 12 Simples está preservada. As correspondências das sete Duplas e das doze Simples, na linha curta de Aryeh Kaplan declarada pelo guia, correspondem ao texto de referência consultado. A distinção entre texto antigo e elaboração HNK aparece de forma explícita nas fichas, sobretudo nas mais recentes.

A auditoria não recomenda reabrir em bloco as 22 aprovações. Recomenda correções pontuais de terminologia, padronização e metadados editoriais. As propostas abaixo exigem aprovação antes de alterar fichas ou o índice.

## 2. Achados prioritários

### A-01 — Resh: tradução do polo contrário

**Severidade:** MÉDIA — precisão textual  
**Arquivo:** `LETTERS/09-RESH.md`; também tabela do README  
**Evidência:** a tradução curta de Kaplan, em 4:1, apresenta o contrário de “seed” como “desolation”. A ficha registra “esterilidade” como polo contrário e reconhece que outras apresentações trazem “desolação”.  
**Análise:** “esterilidade” é uma interpretação possível da ausência de semente/fruto, mas não reproduz com precisão o termo inglês “desolation”. Como a ficha declara adotar Kaplan, o par deve preservar a tradução da fonte.  
**Proposta:** usar “Semente / desolação” na camada textual e no README. Se “esterilidade” for mantida, apresentá-la apenas como explicação interpretativa secundária, não como tradução direta.

### A-02 — Tav: terminologia do polo contrário

**Severidade:** BAIXA — precisão terminológica  
**Arquivo:** `LETTERS/10-TAV.md`; também tabela do README  
**Evidência:** Kaplan traduz o polo contrário de “dominance” como “subjugation”. A ficha usa “servidão / submissão”.  
**Análise:** a formulação atual é compreensível, mas “subjugação” é a correspondência lexical mais direta.  
**Proposta:** registrar “Domínio / subjugação”, podendo manter “servidão ou submissão” como gloss explicativo.

### A-03 — Estado do README

**Severidade:** MÉDIA — governança documental  
**Arquivo:** `README.md`  
**Evidência:** o cabeçalho informa “EM DESENVOLVIMENTO — 22 DE 22 FICHAS APROVADAS”, enquanto o corpo informa que não há fichas pendentes.  
**Análise:** a expressão “em desenvolvimento” pode sugerir que a primeira rodada das fichas não foi concluída. O guia pode continuar sujeito a revisão sem que as 22 fichas permaneçam em desenvolvimento.  
**Proposta:** substituir por “CONCLUÍDO — PRIMEIRA RODADA EDITORIAL; 22 DE 22 FICHAS APROVADAS” ou formulação equivalente.

### A-04 — Quebras de linha literais no índice

**Severidade:** BAIXA — formatação  
**Arquivo:** `README.md`  
**Evidência:** após o link de Pe, o conteúdo contém os caracteres literais `\n` entre alguns itens da lista.  
**Análise:** isso prejudica a leitura do Markdown e pode exibir os caracteres como texto.  
**Proposta:** substituir as sequências literais por quebras de linha reais, mantendo um item por linha.

### A-05 — Nomes de arquivos com sufixo PROPOSAL

**Severidade:** BAIXA — consistência de arquivo  
**Arquivos:** `16-YOD-PROPOSAL.md` até `22-QOF-PROPOSAL.md`  
**Evidência:** os arquivos estão marcados internamente como aprovados, e o README os lista em “Fichas aprovadas”, mas os nomes continuam contendo `PROPOSAL`.  
**Análise:** o nome de arquivo preserva uma etapa anterior e pode induzir leitores e ferramentas a interpretar as fichas como propostas pendentes.  
**Proposta:** avaliar renomeação para `16-YOD.md` até `22-QOF.md`, atualizando todos os links e referências. Não renomear sem aprovação, pois isso altera caminhos públicos.

## 3. Padronização e consistência

### P-01 — Fontes e referências das três Mães

As fichas Alef, Mem e Shin declaram como base a tradução portuguesa baseada em Elias Lipiner (1992), capítulo III. As demais fichas utilizam Kaplan e, em geral, Hayman e Bar-Asher como referências de controle.

**Proposta:** padronizar a seção de referências das três Mães com identificação bibliográfica completa de Lipiner e indicação dos versículos/loci efetivamente usados. Acrescentar Hayman/Bar-Asher como referências de controle somente quando os loci tiverem sido de fato cotejados; não inserir referências decorativas.

### P-02 — Estrutura desigual das fichas

As fichas 01–08 são mais compactas; 09–22 adotam estrutura numerada mais completa, incluindo diferenciação editorial, controle recensional, referências e notas epistemológicas.

**Proposta:** adotar uma estrutura editorial comum para uma futura revisão de conjunto, sem expandir automaticamente o conteúdo nem alterar as personalidades aprovadas. A revisão deve preservar a profundidade específica de cada letra e evitar preenchimento repetitivo.

### P-03 — Terminologia dos três últimos órgãos

As formas “hemsess”, “kivah” e “korkeban” são mantidas conforme Kaplan, sem equivalência anatômica moderna definitiva. Essa cautela deve ser preservada. Kaplan discute as dificuldades terminológicas e registra que os termos podem remeter a estruturas digestivas de animais ruminantes ou aves; outras traduções também divergem na identificação.

**Proposta:** acrescentar uma nota comum de terminologia, citando Kaplan e uma tradução acadêmica comparativa, sem substituir as transliterações adotadas na tabela curta. Não converter esses termos em órgãos humanos por conjectura.

## 4. Verificações textuais que não exigem correção nesta etapa

1. **Três Mães:** as associações de Alef/Ar, Mem/Água e Shin/Fogo e as correspondências de ano e corpo estão coerentes com a tradução de referência declarada. A camada HNK está identificada como elaboração autoral.
2. **Sete Duplas:** a sequência Bet, Gimel, Dalet, Kaf, Pe, Resh e Tav e as correspondências de qualidade, astro, dia e porta corporal seguem a versão curta de Kaplan consultada.
3. **Doze Simples:** a sequência He–Qof e suas faculdades — visão, audição, olfato, fala, paladar, união sexual, ação, movimento, ira, riso, pensamento e sono — correspondem à lista de 5:1 na versão curta.
4. **Correspondências cosmológicas das Simples:** as associações de signos, meses e partes do corpo, de He a Qof, seguem a distribuição individual de 5:2 da versão curta.
5. **Controle recensional:** as fichas alertam para diferenças entre versões e não apresentam a tabela curta como única forma histórica.
6. **Fronteira epistemológica:** os nomes de personalidade, capacidades, funções e desequilíbrios são apresentados como desenvolvimento HNK, não como declarações literais do texto antigo.

## 5. Observações de rigor

- A numeração de capítulos e versículos depende da edição/recensão. Toda referência acadêmica futura deve identificar a edição ou citar o incipit hebraico, evitando tratar a numeração como universal.
- “União sexual” (*coition*), “ira” (*anger*), “riso” (*laughter/mirth*) e “sono” (*sleep*) devem permanecer reconhecíveis na camada textual. A ampliação para vínculo, assertividade, júbilo e restauração pertence à interpretação e à elaboração HNK.
- A posição final de Qof na lista permite dizer que ela encerra a sequência de doze faculdades na versão adotada. Não permite afirmar que o texto antigo apresenta o sono como conclusão espiritual ou terapêutica do ciclo.
- A aprovação editorial humana valida a construção HNK, não transforma a interpretação em evidência histórica.

## 6. Fontes consultadas

- KAPLAN, Aryeh. *Sefer Yetzirah: The Book of Creation*. Versão curta, cap. 3, 4 e 5; especialmente 3:3–8, 4:1–12 e 5:1–2.
- HAYMAN, A. Peter. *Sefer Yesira: Edition, Translation and Text-Critical Commentary*. Tübingen: Mohr Siebeck, 2004.
- BAR-ASHER, Avishai. Estudo da forma antiga atestada na Genizá. *Tarbiz*, v. 89, n. 2, 2023, p. 231–323.
- Sefaria, *Sefer Yetzirah*, cap. 5, tradução e texto de consulta: https://www.sefaria.org/Sefer_Yetzirah.5
- Aryeh Kaplan, tradução da versão curta, cap. 3–5: https://psyche.com/psyche/txt/kaplan_sy_short.html

## 7. Disposição

**Resultado:** APROVADO COMO RELATÓRIO DE AUDITORIA; CORREÇÕES NÃO APLICADAS.  
**Fichas aprovadas:** permanecem inalteradas.  
**Próxima decisão editorial:** avaliar A-01 a A-05 e P-01 a P-03.  
**Regra:** cada alteração substantiva em ficha aprovada deverá ser apresentada com justificativa e submetida a nova aprovação.
