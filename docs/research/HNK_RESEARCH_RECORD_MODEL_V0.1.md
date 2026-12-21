# HNK — Modelo de Registro de Pesquisa V0.1

**Estado:** APROVADO PELO PROPRIETÁRIO — MODELO DOCUMENTAL  
**Etapa:** M4  
**Data:** 2026-12-21  
**Escopo:** pesquisa documental, classificação, avaliação epistêmica, análise de compatibilidade e governança  
**Limite:** este modelo não aprova doutrinas, entidades, alegações metafísicas, práticas ou incorporação canônica.

## 1. Finalidade

Estabelecer uma ficha rastreável e uniforme para registrar objetos de pesquisa de diferentes tradições e sistemas. O modelo mantém independentes:

1. descrição da fonte e do objeto;
2. classificação taxonômica conforme M2;
3. avaliação epistêmica (3A);
4. avaliação de compatibilidade teológica e institucional (3B), conforme M3;
5. decisão e estado de governança;
6. eventual aplicação autorizada, que exige decisão própria.

A classificação de um objeto não significa que sua alegação seja verdadeira, que sua prática seja segura ou que seja compatível com os fundamentos HNK.

## 2. Estrutura em cinco blocos

### Bloco 1 — Identidade, contexto e fontes

Identifica o objeto e delimita o que será estudado.

Campos mínimos do objeto:
- `id`: identificador estável, formato recomendado `HNK-OBJ-000001`;
- `title`: título claro;
- `tradition`: tradição, escola ou sistema atribuído, sem presumir unidade interna;
- `author`: autor, comunidade ou atribuição, quando conhecida;
- `object_type`: proposição, doutrina/conceito, experiência, prática/método, entidade/agente alegado, símbolo, documento/fonte, sistema/instituição ou resultado alegado;
- `description`: descrição neutra;
- `historical_context`: contexto histórico e cultural;
- `original_language`: idioma original, quando identificável;
- `related_sources`: referências a fontes registradas;
- `scope`: limites explícitos da investigação;
- `rights_status`: estado de direitos e permissões;
- `created_at` e `updated_at`: datas de criação e atualização.

Cada fonte deve possuir registro próprio, recomendado como `HNK-SRC-000001`, com autor, título, obra, edição, editora/publicação, data, idioma, localização/páginas, tipo de fonte, URL ou identificador persistente quando disponível, direitos, integridade, limitações e data de consulta. Distinguir fonte primária, secundária, testemunho e comentário.

### Bloco 2 — Descrição e classificação taxonômica M2

Preservar integralmente as dimensões aprovadas em M2. Uma classificação pode ter múltiplos valores quando a fonte justificar essa pluralidade.

Para cada classificação, registrar:
- `classification_id` (recomendado `HNK-CLS-000001`);
- dimensão e código taxonômico;
- elemento específico classificado;
- fonte e localização;
- justificativa textual;
- origem da atribuição: declarada pela fonte, inferida pelo analista, mista ou indeterminada;
- responsável pela classificação;
- estado da classificação conforme M2.

Não preencher lacunas por analogia. Usar os estados M2 pertinentes, incluindo CLASSIFICADO, PARCIALMENTE CLASSIFICADO, NÃO AVALIADO, NÃO APLICÁVEL, SEM CORRESPONDÊNCIA, INCOMPARÁVEL, EM DISPUTA e AGUARDANDO FONTE.

### Bloco 3A — Avaliação epistêmica

A unidade de análise é a afirmação individual, não a tradição inteira. Cada afirmação recebe ID próprio, recomendado como `HNK-CLM-000001`.

Campos:
- `statement`: formulação precisa da afirmação;
- `claim_type`: histórica, textual, empírica, testemunhal, interpretativa, teológica, metafísica, causal ou outra categoria justificada;
- `source_refs`: fontes e localizações;
- `supporting_material`: elementos favoráveis;
- `counterevidence`: contraevidências e objeções;
- `interpretations`: interpretações concorrentes, identificadas como tais;
- `epistemic_status`: estado de avaliação;
- `confidence`: confiança justificada, sem falsa precisão;
- `limitations`: limites e lacunas.

Estados complementares propostos para a avaliação da afirmação: DOCUMENTADO, CORROBORADO, RELATADO, INTERPRETADO, HIPOTÉTICO, CONTESTADO e NÃO RESOLVIDO. Eles não substituem os códigos D1–D10 da dimensão epistêmica M2: são uma síntese avaliativa da afirmação, enquanto D1–D10 descrevem o estatuto dos materiais e registros.

Regra central: demonstrar que uma pessoa relatou uma experiência não demonstra, por si só, a explicação metafísica atribuída a essa experiência. Distinguir ocorrência do relato, ocorrência da experiência, interpretação e explicação causal.

### Bloco 3B — Compatibilidade teológica e institucional

Manter este bloco separado da avaliação epistêmica. Uma afirmação pode estar historicamente bem documentada e ainda assim ser incompatível com os fundamentos HNK; pode também ser compatível em determinado escopo sem estar comprovada.

Registrar:
- `compatibility_id` (recomendado `HNK-CMP-000001`);
- objeto e escopo exato avaliado;
- resultado K1–K5, conforme M3;
- critérios M3 examinados: T01–T05, E01–E03 e I01–I02;
- convergências, tensões, incompatibilidades e objeções;
- justificativa por critério;
- fontes e decisões relacionadas;
- confiança e limitações;
- responsável pela avaliação;
- autoridade competente para decisão, quando aplicável.

Categorias M3:
- K1 — Compatível;
- K2 — Compatível mediante delimitação;
- K3 — Em tensão teológica;
- K4 — Incompatível;
- K5 — Não avaliado.

Não atribuir K1/K2 à tradição inteira quando a avaliação cobre apenas um objeto delimitado. K1/K2 não autorizam práticas ou incorporação doutrinária.

### Bloco 4 — Decisão e governança

Registrar separadamente o estado editorial/decisório:
- EM PESQUISA;
- DOCUMENTADO;
- CLASSIFICADO;
- AVALIADO;
- RECOMENDADO;
- APROVADO;
- REJEITADO;
- ADIADO;
- BLOQUEADO;
- ARQUIVADO.

Cada decisão deve ter registro próprio, recomendado como `HNK-DEC-000001`, com autoridade, data, objeto, escopo, decisão, justificativa, condições, documentos afetados, histórico e eventual supersessão. Uma recomendação não é aprovação. Aprovação deve declarar exatamente o que foi aprovado.

A aprovação de estudo, classificação, publicação, incorporação metodológica, incorporação doutrinária, prática, alteração constitucional ou inclusão na Bíblia HNK-MAV são decisões distintas e não podem ser inferidas umas das outras.

### Bloco 5 — Aplicação autorizada

Este bloco registra apenas aplicações que tenham autorização explícita e independente. Deve conter finalidade, público, escopo, condições, responsável, avaliação de riscos, consentimento, salvaguardas, prazo, critérios de interrupção e autoridade aprovadora.

A ausência de autorização deve ser expressa. O modelo não habilita automaticamente qualquer prática. Na fase atual, nenhuma prática ritual está autorizada; permanecem permitidos apenas estudo documental, histórico, conceitual e comparativo dentro dos limites aprovados.

## 3. Identificadores

Prefixos recomendados:
- `HNK-OBJ-000001` — objeto de pesquisa;
- `HNK-SRC-000001` — fonte;
- `HNK-CLM-000001` — afirmação;
- `HNK-CLS-000001` — classificação;
- `HNK-EPI-000001` — avaliação epistêmica;
- `HNK-CMP-000001` — avaliação de compatibilidade;
- `HNK-DEC-000001` — decisão;
- `HNK-REV-000001` — revisão.

IDs são permanentes e não devem ser reutilizados. Correções geram nova revisão com histórico preservado.

## 4. Exemplo de leitura metodológica

Uma oração cristã, uma evocação descrita por Franz Bardon e uma invocação em Peter J. Carroll podem ser registradas e classificadas sem equipará-las. A classificação M2 descreve objeto, função, modalidade, estatuto documental e contexto. A avaliação 3A examina afirmações específicas e suas evidências. A avaliação 3B verifica compatibilidade com os critérios M3. A decisão de governança determina o que pode ser aprovado. Nenhuma dessas etapas, isoladamente, autoriza execução prática.

## 5. Relação entre repositórios e autoridades

- CODEX-HNK: pesquisa, documentação, taxonomia, avaliação e governança dentro de seu escopo.
- HNK-KODE: mantém sua própria estrutura, autoridade e decisões; integração exige procedimento próprio.
- Bíblia HNK-MAV: repositório independente; CODEX-HNK pode consultá-la nos limites aprovados, sem escrita ou transferência de autoridade.

## 6. Proveniência e revisão

Toda afirmação, classificação e avaliação deve apontar sua fonte ou declarar que não há fonte disponível. Registrar autor da análise, data, versão do modelo, alterações, justificativas e referências. Não apagar silenciosamente avaliações anteriores. Correções devem ser rastreáveis e preservar o histórico.

## 7. Relação com o contrato técnico

Este documento define o modelo conceitual e documental V0.1. O arquivo JSON Schema correspondente formaliza estrutura de dados para intercâmbio e validação sintática; não substitui a interpretação humana, a autoridade decisória, a avaliação epistêmica ou os critérios M3. Alterações futuras exigem versionamento explícito e migração documentada.
