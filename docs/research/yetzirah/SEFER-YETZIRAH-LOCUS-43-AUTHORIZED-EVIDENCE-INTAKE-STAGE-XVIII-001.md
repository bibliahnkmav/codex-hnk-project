# SEFER YEṢIRAH — STAGE XVIII: PROTOCOLO DE AQUISIÇÃO AUTORIZADA E RECEPÇÃO DE EVIDÊNCIAS

**ID:** HNK-YETZIRAH-LOCUS-43-AUTHORIZED-EVIDENCE-INTAKE-STAGE-XVIII-001  
**Estado:** PROTOCOLO OPERACIONAL; AQUISIÇÃO E COLAÇÃO NÃO EXECUTADAS  
**Base:** CODEX-HNK `main`, commit `249994d4bf70da9a6a9c3accad682794cc087c21`  
**Alvo:** converter as lacunas da Etapa XVII em um procedimento verificável para solicitar, receber, validar e registrar os materiais necessários ao estudo do locus 4.3.

---

## 1. Relação com as etapas anteriores

A Etapa XVII concluiu que as referências de Hayman (2004) e Bar-Asher (2023) estão identificadas, mas que as páginas críticas, seus aparatos e suas notas ainda não integram o conjunto documental verificado. Também não foi demonstrado que Cambridge T-S K 21.56 contenha o locus 4.3.

Esta etapa não preenche essas lacunas por inferência. Define como receber evidências legítimas sem confundir:

- referência bibliográfica com documento adquirido;
- extração OCR com leitura conferida;
- reprodução contextual com testemunho identificado;
- edição crítica com manuscrito;
- transcrição editorial com colação paleográfica.

Nenhuma aquisição, consulta a manuscrito ou colação é declarada como realizada por este protocolo.

## 2. Ordem de prioridade documental

### Prioridade 1 — Hayman (2004), §38

Solicitar ou obter por acesso institucional/autorizado:

1. página ou páginas completas do §38;
2. as três colunas sinóticas na extensão em que aparecem na edição;
3. aparato crítico correspondente;
4. legenda integral das siglas de manuscritos;
5. notas editoriais e convenções tipográficas necessárias para interpretar colchetes, reconstruções, lacunas e suplementos;
6. ao menos uma página de contexto anterior e posterior, quando necessária para compreender a unidade.

**Pergunta que o pacote deve permitir responder:** qual é exatamente o texto impresso em cada coluna, quais leituras são atestadas no aparato e qual é o estatuto editorial de `[והוא נושא את כולם]`?

Não remover os colchetes nem converter reconstrução em leitura manuscrita.

### Prioridade 2 — Bar-Asher (2023), pp. 245–249

Solicitar ou obter por rota institucional/autorizada:

1. páginas 245–249 completas e legíveis;
2. notas de rodapé correspondentes;
3. contexto imediatamente anterior e posterior, se necessário;
4. lista/legenda das abreviações de testemunhos citados nessas páginas;
5. metadados bibliográficos do artigo e identificação inequívoca da versão recebida.

**Pergunta que o pacote deve permitir responder:** qual unidade textual é efetivamente apresentada nessas páginas, quais testemunhos são citados e quais afirmações são do autor, sem presumir equivalência com Hayman §38.

A tese recensional de Bar-Asher deve permanecer atribuída ao autor, não apresentada como consenso.

### Prioridade 3 — Livro 2 HNK e sua fonte imediata

Solicitar ou localizar no acervo do projeto:

1. bibliografia completa do Livro 2;
2. edição, tradução ou material de trabalho utilizado para as páginas 2 e 58;
3. notas, rascunhos ou arquivos de origem que expliquem a redação;
4. versões anteriores do documento, se preservadas.

**Pergunta que o pacote deve permitir responder:** a divergência entre “Sete duplas” (p. 2) e “sete letras simples” (p. 58) deriva de fontes diferentes, lapso editorial, alteração de versão ou outra causa documental?

Até a resposta ser sustentada por fonte, a hipótese de lapso permanece hipótese.

### Prioridade 4 — testemunhos manuscritos

Somente após leitura do aparato de Hayman e das notas de Bar-Asher:

1. identificar as siglas e testemunhos efetivamente relevantes ao locus;
2. confirmar localização catalográfica e conteúdo atribuído a cada testemunho;
3. verificar condições de consulta, reprodução e uso;
4. solicitar imagens apenas por canais autorizados;
5. não usar T-S K 21.56 como testemunho do locus sem demonstração textual explícita.

Não solicitar imagens indiscriminadamente de todos os manuscritos candidatos. A seleção deve decorrer das evidências editoriais verificadas.

## 3. Registro obrigatório de cada item recebido

Cada arquivo ou conjunto de imagens deve receber uma ficha com os seguintes campos:

| Campo | Registro exigido |
|---|---|
| ID interno | Identificador único, sem reutilização |
| Pacote | A — Hayman; B — Bar-Asher; C — manuscrito; D — Livro 2 |
| Título/descrição | Título bibliográfico ou descrição objetiva do item |
| Autor/editor | Conforme a fonte |
| Edição/versão | Ano, volume, fascículo ou versão digital |
| Páginas/folhas | Intervalo exato, incluindo contexto |
| Origem | Instituição, biblioteca, editora ou titular que forneceu |
| Rota de obtenção | URL institucional, empréstimo, compra, acesso acadêmico ou fornecimento autorizado |
| Data de obtenção | Data efetiva, não data presumida |
| Condições de uso | Consulta, armazenamento, reprodução e publicação |
| Integridade | Nome original, formato, tamanho e SHA-256 |
| Qualidade | Resolução, cortes, páginas ausentes, legibilidade |
| Verificação | Nome/função do responsável e data da conferência |
| Limitações | OCR, baixa resolução, notas cortadas, ausência de legenda etc. |

Não registrar credenciais, dados privados ou informações de acesso restrito no repositório. A ficha deve descrever a proveniência sem expor dados sensíveis.

## 4. Procedimento de validação visual

Após a recepção:

1. preservar uma cópia original, sem edição;
2. calcular SHA-256 do arquivo recebido;
3. verificar se todas as páginas solicitadas estão presentes e na ordem correta;
4. confirmar visualmente cabeçalhos, paginação impressa, notas e margens;
5. comparar a paginação digital com a paginação impressa;
6. identificar cortes, sombras, páginas ilegíveis ou imagens incompletas;
7. produzir cópia de trabalho separada, sem substituir o original;
8. usar OCR apenas para navegação e busca preliminar;
9. conferir manualmente qualquer texto hebraico, sigla, pontuação ou sinal editorial citado no estudo.

A transcrição de trabalho deve apontar página/coluna/nota exata. Não corrigir silenciosamente grafia, pontuação ou sinais da edição.

## 5. Níveis de evidência e critérios de promoção

Manter os níveis definidos nas etapas anteriores:

- **L0 — referência/localização:** registro bibliográfico, catálogo ou rota de acesso, sem leitura direta suficiente do conteúdo crítico.
- **L1 — confirmação documental:** item primário recebido e identificado; formulação visível confirmada, ainda sem comparação crítica suficiente.
- **L2 — leitura editorial conferida:** leitura transcrita diretamente de edição identificada, com página e contexto.
- **L3 — comparação crítica:** leituras de edições/testemunhos comparadas com aparato e siglas conferidos.
- **L4 — evidência manuscrita direta:** imagem/fac-símile autorizado e legível do testemunho pertinente, com identificação codicológica e localização do locus.

A promoção é específica por afirmação. Um PDF recebido não eleva automaticamente todos os dados do pacote. A evidência de uma edição não equivale a evidência manuscrita direta.

## 6. Portões para iniciar a colação editorial

A colação editorial do locus 4.3 somente poderá começar quando houver:

- Hayman §38 legível, incluindo colunas, aparato e legenda das siglas; ou uma declaração explícita de que o estudo será limitado à leitura de uma única edição;
- Bar-Asher pp. 245–249 legíveis, incluindo notas, caso se pretenda comparar a unidade com a proposta de Bar-Asher;
- correspondência entre unidades demonstrada por incipit e contexto, não apenas por numeração;
- registro das incertezas e dos sinais editoriais originais.

Se apenas Hayman for recebido, pode-se produzir uma ficha de leitura de Hayman. Não se pode declarar concordância ou divergência com Bar-Asher sem consultar Bar-Asher. A mesma regra vale no sentido inverso.

## 7. Portões para colação paleográfica

A colação paleográfica exige cumulativamente:

1. identificação do manuscrito no aparato ou em fonte catalográfica confiável;
2. confirmação de que o fólio contém o locus;
3. imagem/fac-símile autorizado, legível e completo o bastante para a leitura;
4. identificação do fólio, coluna e posição do texto;
5. distinção entre leitura visível, dano material, abreviatura, correção e conjectura do editor;
6. revisão independente quando a leitura for decisiva ou ambígua.

Sem esses requisitos, descrever o trabalho como análise de edição ou de reprodução secundária, nunca como colação paleográfica.

## 8. Entregáveis esperados após a aquisição

Quando os materiais forem efetivamente recebidos, criar registros separados:

- ficha de fonte Hayman, com transcrição diplomática das colunas pertinentes e aparato;
- ficha de fonte Bar-Asher, com transcrição conferida, notas e testemunhos citados;
- tabela de alinhamento por incipit/contexto;
- registro de variantes, distinguindo leitura atestada, reconstrução editorial e conjectura;
- ficha da fonte imediata do Livro 2, se identificada;
- relatório de lacunas remanescentes e permissões de uso.

Não antecipar esses entregáveis como se já estivessem concluídos.

## 9. Restrições e integridade

- Usar somente cópias obtidas por meios autorizados.
- Não contornar paywalls, restrições de biblioteca ou condições de consulta.
- Não publicar páginas protegidas sem permissão.
- Não substituir fontes primárias por OCR, citações de terceiros ou cópias de origem incerta.
- Não inferir o conteúdo de manuscrito a partir de sua mera menção em artigo ou catálogo.
- Não alterar o texto do Livro 2, o Mandala ROOT, as construções geométricas HNK ou o cânon bíblico HNK-MAV nesta etapa.
- Toda proposta futura de correção editorial deve apresentar evidência, justificativa e impacto textual.

## 10. Critério de encerramento da Etapa XVIII

Esta etapa será considerada operacionalmente concluída quando o protocolo estiver integrado ao repositório. A pesquisa documental só avançará para colação quando os arquivos e metadados requeridos forem efetivamente recebidos e validados.

**Conclusão:** a Etapa XVIII transforma a lista de lacunas da Etapa XVII em um fluxo auditável de aquisição e validação. Ela não afirma que as fontes foram obtidas, que as leituras foram conferidas ou que qualquer variante foi estabelecida. O próximo avanço dependerá da entrada documental real, com proveniência e integridade verificáveis.
