# Avaliação Crítica da Matriz Analítica HNK V0.1

- **Registro:** HNK-MATRIX-REVIEW-001
- **Data:** 2026-12-21
- **Base:** `docs/architecture/HNK_MATRIX_V0.1_ANALYTICAL_MODEL_DRAFT.md`
- **Estado:** AVALIAÇÃO DOCUMENTAL CONCLUÍDA — RECOMENDAÇÕES SUBMETIDAS AO PROPRIETÁRIO
- **Natureza:** revisão metodológica; não canônica e não normativa.

## 1. Escopo e conclusão executiva

A revisão examinou coerência interna, compatibilidade com M2–M6, clareza das unidades de análise, separação entre descrição e avaliação, e riscos de ambiguidade na futura serialização.

**Conclusão:** a proposta é metodologicamente aproveitável e deve ser preservada como direção de trabalho. Entretanto, não está pronta para aprovação como modelo estável ou especificação de dados. Recomenda-se uma revisão V0.2 antes de qualquer contrato técnico.

A proposta acerta ao não universalizar a matriz 5×5 de Carroll, manter as tradições em seus próprios vocabulários, delimitar objetos e separar pesquisa, compatibilidade, governança e aplicação. As recomendações abaixo corrigem ambiguidades sem descartar essa estrutura.

## 2. Achados

### A01 — Colisão de nomenclatura com M2 (alta prioridade)

Os códigos F1–F9 e M1–M9 reproduzem vocabulários já existentes na taxonomia M2, mas a letra M também identifica a etapa M2 e categorias da taxonomia. A proposta não esclarece se esses códigos são aliases, subconjuntos ou novas categorias.

**Risco:** registros e discussões podem confundir “M2” como etapa metodológica, código de modalidade e código de classificação.

**Recomendação:** não criar uma segunda taxonomia. Referenciar diretamente os identificadores estáveis de M2 para função e modalidade. Se a matriz precisar de códigos de navegação próprios, usar namespace inequívoco, por exemplo `HX-FN-*` e `HX-MD-*`, declarando formalmente que são referências aos conceitos M2, não conceitos concorrentes. A escolha final do namespace deve ocorrer antes da V0.2.

### A02 — Eixo C reúne dimensões independentes (alta prioridade)

O Eixo C é apresentado como um eixo único, mas contém estatuto epistêmico, compatibilidade e governança/autoridade. M2–M6 e M3 exigem que essas dimensões permaneçam independentes.

**Recomendação:** substituir “Eixo C” por três dimensões transversais independentes:
- C1 — Estatuto epistêmico/proveniência da afirmação;
- C2 — Compatibilidade M3 (K1–K5), com justificativas T/E/I;
- C3 — Governança, autoridade e estado editorial;
- autorização de aplicação deve continuar como decisão separada e explícita, não como consequência de C3.

Não calcular nota agregada nem permitir compensação entre dimensões.

### A03 — Ausência de cardinalidade e granularidade (alta prioridade)

A proposta permite múltiplas funções e modalidades, mas não define como associá-las ao objeto nem como lidar com subcomponentes.

**Recomendação:** adotar classificação multirrótulo. Cada atribuição deve apontar: objeto-alvo ou parte delimitada; código; origem (declaração da fonte, atribuição de terceiro ou inferência do analista); justificativa; fonte/trecho; responsável e estado. Não presumir que todas as funções/modos se aplicam ao objeto inteiro.

### A04 — Estados de classificação aplicados genericamente (média prioridade)

A lista M2 de estados é útil, mas não está definido como cada eixo usa os estados nem se CLASSIFIED significa que todas as dimensões foram preenchidas.

**Recomendação:** registrar estado por dimensão e, quando necessário, por atribuição. O estado global deve ser derivado apenas como resumo informativo, nunca substituir estados individuais. NO_MATCH, INCOMPARABLE e NOT_APPLICABLE devem permanecer distintos.

### A05 — Relação com M4 e metadados (alta prioridade)

A seção de metadados da proposta apresenta campos mínimos próprios, mas declara que M4 é a referência estrutural. Isso pode gerar um segundo modelo de registro ou requisitos conflitantes.

**Recomendação:** M4 permanece como contrato documental de referência. A matriz define apenas campos analíticos adicionais ou regras de preenchimento, mediante proposta versionada e aprovação própria. Não declarar novos campos obrigatórios de schema nesta fase.

### A06 — Função declarada, atribuída e inferida (média prioridade)

A distinção aparece no Eixo A, mas não é generalizada para modalidade, objeto, finalidade e afirmações.

**Recomendação:** aplicar proveniência da atribuição a todas as classificações: declaração explícita da fonte; atribuição feita por autor/terceiro; inferência analítica. Inferência deve conter justificativa e não ser redigida como declaração da fonte.

### A07 — Objeto, afirmação, fonte e experiência (alta prioridade)

A matriz reconhece objetos diversos, mas ainda não define relações entre objeto principal, afirmações contidas, fontes e relatos. Uma experiência relatada não deve ser fundida com sua interpretação metafísica.

**Recomendação:** manter a unidade delimitada conforme M2/M4 e explicitar relações referenciais: objeto descrito; afirmação atribuída; fonte que a contém; relato/testemunho; interpretação do relator; interpretação do analista. Não exigir que todos os tipos existam em todo registro.

### A08 — Evocação e Invocação: boa delimitação, falta de protocolo de comparação (média prioridade)

A seção preserva distinções relevantes, mas a comparação ainda pode ser feita por semelhança lexical.

**Recomendação:** toda comparação deve registrar o termo original, definição contextual, função na fonte, pressupostos, destinatário/agente conforme a fonte, modalidade, finalidade e tipo de relação (correspondência textual, analogia limitada, contraste, incomparável ou sem correspondência). Não inferir identidade ontológica ou equivalência teológica.

### A09 — Referência a Carroll e escopo (baixa prioridade)

A distinção entre matriz autoral HNK e matriz 5×5 de Carroll está correta. Deve permanecer claro que a referência a Carroll é índice histórico-comparativo opcional, não estrutura de cobertura obrigatória.

**Recomendação:** manter a seção 6, sem exigir preenchimento de células ou associação a níveis.

## 3. Modelo recomendado após revisão

Preservar a matriz como uma **estrutura de classificação e navegação**, não como uma nova ontologia nem como substituta de M2–M6.

Estrutura recomendada:
1. **Objeto e proveniência:** objeto delimitado, afirmações, fonte, idioma/edição, contexto e relações.
2. **Classificação descritiva:** funções e modalidades referenciadas a M2, multirrótulo, cada atribuição com origem e justificativa.
3. **Avaliação epistêmica:** estatutos M2, fontes, evidências, contraevidências e limites.
4. **Compatibilidade:** avaliação M3 independente, K1–K5 e critérios T/E/I.
5. **Governança:** estado editorial, autoridade, direitos, revisão e decisão.
6. **Aplicação:** autorização independente e explícita, quando aplicável; permanece desabilitada nesta fase.

Os itens 3–6 são dimensões independentes, não níveis de uma pontuação.

## 4. Decisões metodológicas recomendadas para V0.2

| ID | Recomendação | Prioridade |
|---|---|---|
| R01 | Reutilizar M2 para funções/modalidades; eliminar colisões de códigos ou definir namespace inequívoco | Alta |
| R02 | Desmembrar o atual Eixo C em dimensões epistêmica, compatibilidade e governança | Alta |
| R03 | Definir classificação multirrótulo e granularidade por objeto/parte | Alta |
| R04 | Definir estado por dimensão/atribuição; global apenas como resumo | Média |
| R05 | Preservar M4 como modelo e contrato; não criar schema paralelo | Alta |
| R06 | Padronizar proveniência da atribuição em todas as classificações | Média |
| R07 | Explicitar relações entre objeto, afirmação, fonte, testemunho e interpretação | Alta |
| R08 | Formalizar protocolo comparativo para Evocação/Invocação | Média |
| R09 | Manter Carroll opcional, histórico e contextualizado | Baixa |

## 5. Limites e gates

Esta avaliação:
- não aprova a matriz como cânone;
- não aprova a V0.2, um schema novo ou implementação;
- não altera M2, M3, M4, M5 ou M6;
- não altera Constituição, mapa de autoridade, HNK-KODE ou Bíblia HNK-MAV;
- não autoriza práticas, testes rituais ou aplicação;
- não aprova doutrinariamente qualquer tradição ou objeto.

**Próximo gate recomendado:** produzir uma revisão documental HNK MATRIX V0.2 DRAFT incorporando R01–R09; confrontá-la novamente com M2–M6; então submeter o modelo revisado à aprovação explícita do proprietário. Só depois, em etapa separada, avaliar especificação de dados e eventual impacto em M4.

## 6. Estado final

**AVALIAÇÃO V0.1 CONCLUÍDA.** A direção geral é recomendada com ajustes. A matriz V0.1 permanece proposta não canônica até decisão expressa sobre a versão revisada.
