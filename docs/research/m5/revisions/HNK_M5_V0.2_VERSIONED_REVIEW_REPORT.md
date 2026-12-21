# Revisão Versionada dos Registros M5 — Matriz HNK V0.2

- **Data:** 2026-12-21
- **Estado:** APROVADA E PROMOVIDA — ESCOPO DOCUMENTAL
- **Base:** Relatório do Piloto Documental da Matriz HNK V0.2.
- **Autorização:** AS do proprietário para preparar versões de revisão dos cinco registros.
- **Limite:** cópias de revisão; os registros M5 V0.1 permanecem preservados e inalterados.

## 1. Finalidade e estatuto

Este conjunto aplica aos cinco registros do corpus M5 os ajustes metodológicos identificados no piloto da Matriz HNK V0.2. Os arquivos novos são propostas de revisão documental, não substituem os registros M5 V0.1, não alteram M2, M3, M4, M5, M6 ou runtime e não representam aprovação doutrinária nem autorização de aplicação.

O campo `schema_version` permanece `HNK-RESEARCH-RECORD-0.1`, pois o schema M4 V0.1 não foi alterado. O sufixo `V0.2-REVIEW` identifica a revisão analítica baseada na Matriz V0.2, não uma nova versão do contrato de dados.

## 2. Arquivos preparados

| Objeto | Registro de revisão |
|---|---|
| Mateus 6:9–13 — oração ensinada por Jesus | [HNK-OBJ-000001-CHRISTIAN-PRAYER-V0.2-REVIEW.json](HNK-OBJ-000001-CHRISTIAN-PRAYER-V0.2-REVIEW.json) |
| Franz Bardon — habitantes do plano astral | [HNK-OBJ-000002-BARDON-ASTRAL-PLANE-V0.2-REVIEW.json](HNK-OBJ-000002-BARDON-ASTRAL-PLANE-V0.2-REVIEW.json) |
| Peter J. Carroll — definição de invocação no Liber KKK | [HNK-OBJ-000003-CARROLL-LIBER-KKK-V0.2-REVIEW.json](HNK-OBJ-000003-CARROLL-LIBER-KKK-V0.2-REVIEW.json) |
| Allan Kardec — questão 459 de O Livro dos Espíritos | [HNK-OBJ-000004-KARDEC-SPIRITS-INFLUENCE-V0.2-REVIEW.json](HNK-OBJ-000004-KARDEC-SPIRITS-INFLUENCE-V0.2-REVIEW.json) |
| Leal de Souza — representação histórica dos guias (1932) | [HNK-OBJ-000005-UMBANDA-LEAL-DE-SOUZA-V0.2-REVIEW.json](HNK-OBJ-000005-UMBANDA-LEAL-DE-SOUZA-V0.2-REVIEW.json) |

## 3. Ajustes transversais aplicados

1. **Dimensão E:** removidos os itens artificiais `E-context` da taxonomia. O contexto permanece descrito nos campos abertos de objeto e fonte já existentes no M4.
2. **Proveniência:** substituídas justificativas genéricas por justificativas específicas para cada atribuição, distinguindo declaração da fonte, atribuição feita pela fonte e inferência do analista.
3. **D7:** removido quando funcionava apenas como sinônimo de alegação metafísica não corroborada. D10 permanece associado às perguntas específicas não resolvidas.
4. **Granularidade A:** documento, proposição, conceito, método e agente alegado foram distinguidos onde o piloto identificou fusão de unidades.
5. **Modalidade C:** C1 descreve a fonte textual. Modalidades de método não foram mantidas sem localização e evidência específicas.
6. **Limites funcionais:** classificações B foram individualizadas; atribuições inferenciais e funções não suficientemente estabelecidas foram explicitadas como tais.

## 4. Ajustes específicos por registro

### 4.1 Mateus 6:9–13
- Mantidos A4, B1/B4/B6/B8/B9, C1 e D1/D6.
- Removido C5 por ausência de base suficiente para classificar a unidade como contemplativa.
- B8 foi delimitado ao pedido de livramento; B9 ao perdão/reconciliação, sem prometer efeito terapêutico automático.
- B1/B4/B6/B8/B9 agora têm justificativas individuais.

### 4.2 Franz Bardon
- A2 (conceito cosmológico) e A5 (seres alegados) foram separados.
- B2 e B4 receberam justificativas próprias; B4 permanece como inferência delimitada.
- Removido D7; D10 delimita a questão ontológica não resolvida.
- C1 descreve apenas a exposição textual.

### 4.3 Peter J. Carroll
- A2 (conceito) e A4 (método descrito) foram separados.
- B2 foi delimitado ao conteúdo inspiracional/cognitivo atribuído pelo autor.
- B5 permanece **PARTIALLY_CLASSIFIED**, explicitamente inferencial e reavaliável.
- C1 descreve a definição textual. C3/C4/C7 foram removidos por falta de localização e sustentação específica no recorte utilizado.
- Removido D7; D10 delimita eficácia e explicação não resolvidas.

### 4.4 Allan Kardec
- A1 (proposição) e A2 (conceito, quando tratado como subobjeto separado) foram distinguidos.
- Mantido B2; removido B4, que não estava suficientemente sustentado no recorte.
- D4 registra somente a atribuição de resposta a interlocutores espirituais feita pela própria obra; não valida a origem espiritual.
- Removido D7; D10 delimita origem da comunicação e verdade metafísica não resolvidas.
- A necessidade de cotejo com o francês original permanece pendente.

### 4.5 Leal de Souza (1932)
- A1 (proposição), A5 (agentes alegados) e A7 (documento histórico) foram individualizados.
- B4/B7 foram delimitados às funções atribuídas pelo autor; C6 descreve a dimensão comunitária relatada, não prática executada.
- D1/D3/D6/D10 foram separados por função documental e interpretativa.
- K5 permanece proposta de compatibilidade M5, significando não avaliado no escopo, não neutralidade.

## 5. Elementos preservados

- Os textos das fontes, claims e avaliações epistêmicas existentes não foram reescritos nesta etapa.
- Os resultados K1/K3/K5 permanecem os resultados/propostas do M5 V0.1; não foram convertidos em decisões do proprietário.
- Os cinco registros promovidos em `docs/research/m5/records/v0.2/` estão com estado `APPROVED`, restrito ao escopo documental e vinculado à decisão `DEC-2026-12-21-010` (`HNK-DEC-000006`).
- `application.authorized` permanece `false` em todos os registros.
- O schema M4 V0.1 e o modelo de registro não foram alterados.

## 6. Verificações e limites técnicos

- Os cinco arquivos originais foram recuperados antes da preparação e seus blob SHAs permaneceram os mesmos após a criação das cópias.
- Os cinco novos arquivos foram relidos do repositório e interpretados como JSON válido.
- Foram conferidas a presença das chaves superiores requeridas e as alterações esperadas de códigos.
- Não foi executado validador completo JSON Schema Draft 2020-12. A verificação realizada não equivale a validação integral de conformidade.
- Não houve alteração de runtime, build, typecheck, testes, M2–M6, Constituição, mapa de autoridade, HNK-KODE ou Bíblia HNK-MAV.

## 7. Próximo gate

A aprovação foi concedida pelo proprietário (AS). Os cinco registros V0.2 foram promovidos para `docs/research/m5/records/v0.2/`. As cópias em `revisions/` permanecem como evidência da revisão; os cinco registros M5 V0.1 originais permanecem preservados e inalterados.

Nenhuma prática espiritual, ritual, evocação, invocação ou comunicação mediúnica foi realizada ou autorizada.
