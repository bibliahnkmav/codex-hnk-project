# SEFER YEṢIRAH — STAGE XVI: PLANO EXECUTIVO DE AQUISIÇÃO E FECHAMENTO DAS LACUNAS DE EVIDÊNCIA

**ID:** HNK-YETZIRAH-LOCUS-43-EVIDENCE-ACQUISITION-EXECUTION-PLAN-STAGE-XVI-001  
**Estado:** PLANO OPERACIONAL; AQUISIÇÃO E COLAÇÃO NÃO DECLARADAS COMO CONCLUÍDAS  
**Base:** CODEX-HNK `main`, após a Etapa XV, commit `8e77c8726d65138707c3a7e294127a76e6ac1fc8`  
**Alvo:** converter a matriz da Etapa XV em uma sequência executável de obtenção, validação e registro das fontes necessárias ao locus 4.3.

---

## 1. Finalidade e escopo

A Etapa XV definiu os identificadores de trabalho, os níveis L0–L4 e as condições para distinguir leitura editorial, aparato crítico e testemunho manuscrito. Esta etapa organiza a obtenção das peças que faltam e estabelece critérios objetivos para aceitar cada arquivo ou imagem como evidência utilizável.

O plano não afirma que Hayman, Bar-Asher ou qualquer manuscrito tenham sido novamente consultados nesta etapa. Não acrescenta leituras hebraicas, variantes ou identificações de testemunhos.

## 2. Perguntas que a aquisição precisa resolver

1. Qual é o incipit exato da unidade relevante em Hayman e em Bar-Asher?
2. As duas unidades correspondem textualmente, ou apenas compartilham vocabulário/tema?
3. Qual é o estatuto editorial da cláusula `[והוא נושא את כולם]` em Hayman?
4. Quais testemunhos e siglas sustentam, omitem ou modificam essa cláusula?
5. O fragmento T-S K 21.56 contém efetivamente o locus, ou sua reprodução no artigo serve a outro ponto?
6. Qual edição ou fonte intermediária explica a divergência entre “Sete duplas” (Livro 2, p. 2) e “sete letras simples” (p. 58)?

Nenhuma dessas perguntas será considerada resolvida por coincidência temática ou por OCR isolado.

## 3. Pacotes de aquisição — prioridade

### Pacote A — Hayman (prioridade crítica)

Obter, em uma mesma edição e com paginação identificável:

- página(s) integral(is) da unidade reconstruída como §38;
- colunas sinóticas das três recensões;
- aparato crítico correspondente, sem recortar as notas;
- legenda completa das siglas dos manuscritos;
- convenções editoriais para colchetes, suplementos, conjecturas e reconstruções;
- contexto imediatamente anterior e posterior.

**Aceitação:** páginas legíveis, número de página visível e vínculo inequívoco com a edição de 2004. Um excerto sem aparato não fecha este pacote.

### Pacote B — Bar-Asher (2023), pp. 245–249 (prioridade crítica)

Obter:

- imagens ou PDF legível das páginas 245–249;
- notas de rodapé completas dessas páginas;
- páginas imediatamente anteriores e posteriores, se necessárias para delimitar a unidade;
- legenda de testemunhos e abreviaturas;
- referência bibliográfica completa e identificação da versão consultada.

**Aceitação:** texto hebraico verificável visualmente e notas legíveis. Extração textual/HTML pode servir como índice de busca, não como substituto da conferência visual.

### Pacote C — T-S K 21.56 (prioridade condicionada)

Antes de solicitar ou interpretar o fragmento:

1. identificar no artigo a legenda exata da imagem e sua referência de catálogo;
2. obter metadados de catálogo independentes;
3. verificar se a imagem cobre o locus ou apenas material próximo;
4. registrar limites físicos, fragmentos, lacunas e eventual montagem.

**Regra de parada:** se não for possível demonstrar que o fragmento contém a unidade relevante, classificá-lo como “imagem contextual; locus não confirmado” e não o usar como testemunho do locus.

### Pacote D — fonte imediata do Livro 2 (prioridade alta)

Localizar a bibliografia, edição-base, tradução ou material de trabalho utilizado para as páginas 2 e 58. Registrar separadamente:

- referência completa;
- página/trecho correspondente na fonte;
- idioma da fonte;
- se “duplas” e “simples” traduzem expressões diferentes ou resultam de erro de composição/revisão;
- se a divergência pertence ao autor, à tradução, à edição ou à reprodução.

**Regra:** não emendar o Livro 2 antes de identificar a fonte imediata e apresentar proposta editorial documentada.

## 4. Registro de proveniência obrigatório

Cada item adquirido deverá receber uma ficha com:

| Campo | Conteúdo obrigatório |
|---|---|
| ID | Código estável do item |
| Fonte | Autor, título, edição/periódico, ano |
| Localização | Página, fólio, coluna ou número de catálogo |
| Origem | URL institucional, biblioteca, arquivo ou fornecimento autorizado |
| Arquivo | Nome original e formato |
| Integridade | Completo/parcial; páginas ausentes; qualidade |
| Identificador | SHA-256 do arquivo preservado, quando possível |
| Conferência | Data e responsável pela inspeção |
| Uso permitido | Consulta, citação editorial, reprodução autorizada ou não |
| Nível | L0, L1, L2, L3 ou L4, atribuído somente após verificação |

Não substituir o arquivo original por versão tratada. Derivados de OCR, recortes e imagens ajustadas devem manter vínculo explícito com o original e receber identificadores próprios.

## 5. Fluxo de execução e critérios de passagem

| Etapa | Ação | Saída verificável | Critério para avançar |
|---|---|---|---|
| 1 | Inventariar arquivos e referências disponíveis | Lista de itens e lacunas | Proveniência identificada ou lacuna declarada |
| 2 | Adquirir Hayman | Páginas, colunas, aparato e legenda | Unidade e convenções editoriais legíveis |
| 3 | Adquirir Bar-Asher | Páginas e notas críticas | Texto hebraico e notas conferíveis |
| 4 | Alinhar incipits e contextos | Transcrição diplomática editorial com referências | Correspondência demonstrada, rejeitada ou indeterminada |
| 5 | Examinar cláusula entre colchetes | Ficha de estatuto e aparato | Suporte editorial descrito sem extrapolação |
| 6 | Verificar T-S K 21.56 | Identificação do conteúdo do fragmento | Locus confirmado ou fragmento excluído como testemunho |
| 7 | Rastrear Livro 2 | Cadeia de fonte imediata | Origem da divergência documentada ou explicitamente desconhecida |
| 8 | Sintetizar resultados | Matriz atualizada e relatório de limites | Cada conclusão ligada à evidência correspondente |

A sequência não obriga a aguardar o Pacote C para executar os Pacotes A e B. A colação editorial pode avançar sem imagens manuscritas, desde que seja nomeada como editorial.

## 6. Separação dos níveis de evidência

- **L0 — Localizado:** fonte ou intervalo encontrado; não autoriza citar uma leitura como conferida.
- **L1 — Leitura editorial conferida:** texto impresso inspecionado visualmente; autoriza descrever a leitura daquela edição.
- **L2 — Aparato conferido:** aparato e legenda examinados; autoriza relatar variantes que o editor efetivamente registra.
- **L3 — Testemunho visualizado:** imagem de manuscrito identificada e examinada; permite descrição paleográfica cautelosa.
- **L4 — Colação cruzada:** testemunhos e edições alinhados com referências completas; permite conclusão textual proporcional ao corpus consultado.

O nível deve ser atribuído por item e por pergunta, não globalmente ao projeto. A posse de um PDF não equivale a L1; uma imagem reproduzida sem identificação não equivale a L3.

## 7. Modelos de registro para a futura colação

### 7.1 Unidade textual

- Identificador:
- Edição/testemunho:
- Página/fólio:
- Incipit exatamente como impresso:
- Explicit/contexto final:
- Texto hebraico:
- Sinais editoriais preservados:
- Tradução publicada (em campo separado):
- Estatuto: leitura / suplemento / conjectura / reconstrução / comentário:
- Nível de evidência:
- Observações:

### 7.2 Variante

- Locus:
- Forma de referência:
- Variante:
- Testemunho/sigla:
- Localização exata:
- Fonte que reporta a variante:
- Leitura direta ou relato de editor:
- Imagem examinada?:
- Grau de certeza:
- Observações:

### 7.3 Divergência do Livro 2

- Página do Livro 2:
- Formulação impressa:
- Fonte imediata identificada?:
- Formulação na fonte:
- Idioma:
- Tipo de divergência: tradução / variante textual / composição / revisão / indeterminado:
- Proposta editorial:
- Justificativa:
- Estado de aprovação:

## 8. Salvaguardas acadêmicas e editoriais

- Não atribuir a Bar-Asher consenso que não foi demonstrado; sua proposta histórico-recensional permanece atribuída ao autor.
- Não transformar a reconstrução de Hayman em leitura direta de manuscrito.
- Não tratar a imagem T-S K 21.56 como testemunho do locus sem confirmação.
- Não preencher incipits hebraicos por memória, retroversão ou tradução.
- Não converter semelhança lexical em identidade de unidade textual.
- Não declarar variantes sem testemunho, aparato ou referência verificável.
- Não confundir colação editorial com colação paleográfica.
- Não alterar o Livro 2, o Mandala ROOT ou o cânon bíblico HNK-MAV nesta etapa.

## 9. Condições de conclusão da Etapa XVI

A etapa estará concluída como plano operacional quando este documento estiver integrado à `main`. Isso não significa que a aquisição ou a colação acadêmica estejam concluídas.

A próxima etapa de pesquisa só poderá declarar resultados substantivos após a inspeção das fontes efetivamente adquiridas. Se os materiais não forem obtidos, o relatório deverá registrar a tentativa, o impedimento e o estado L0 correspondente, sem simular avanço de evidência.

**Conclusão:** a Etapa XVI transforma as lacunas identificadas na Etapa XV em um fluxo de aquisição rastreável, com proveniência, critérios de aceitação, níveis de evidência e regras de parada. Seu resultado é um protocolo executável, não uma nova edição do texto nem uma colação já realizada.
