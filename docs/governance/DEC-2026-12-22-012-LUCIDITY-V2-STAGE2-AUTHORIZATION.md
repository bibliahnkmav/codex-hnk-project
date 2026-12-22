# DEC-012 — Autorização da Etapa 2 Lucidity V2

- **Identificador:** DEC-2026-12-22-012
- **Data:** 2026-12-22
- **Autoridade:** Proprietário do HNK
- **Estado:** APROVADA — AUTORIZAÇÃO DE IMPLEMENTAÇÃO DELIMITADA
- **Base normativa:** DEC-2026-12-22-011
- **Contrato:** Lucidity V2 Record/Event V0.3

## 1. Decisão

O proprietário respondeu **AS** à proposta de autorização da Etapa 2. Fica autorizada a implementação de tipos públicos e do núcleo de parsing/validação Lucidity V2 Record/Event, estritamente alinhados aos schemas normativos V0.3, no pacote `packages/lucidity-contract`.

## 2. Escopo autorizado

- Tipos TypeScript públicos Record/Event V2, com vocabulários fechados e condicionais do contrato.
- API aditiva de parsing e validação Record/Event baseada nos schemas normativos V0.3.
- Erros estruturados de parsing/validação.
- Testes automatizados de fixtures e condicionais críticas.
- Verificação de tipos, exports V2 explícitos, documentação e CI isolados.
- Preservação integral dos exports, runtime, testes e artefatos V1.

## 3. Salvaguardas e exclusões

Esta decisão não autoriza:
- alteração dos schemas normativos V0.3;
- modificação ou reinterpretação de Lucidity V1;
- registry global/transacional, event store ou invariantes operacionais globais;
- Bridge, Telemetry, APIs, UI ou consumidores;
- matriz executável/migrador V1→V2, migração de dados, escrita dupla ou rollout;
- desativação V1;
- avanço às Etapas 3–5.

Qualquer alteração normativa ou avanço além deste escopo exige nova submissão e autorização explícita.

## 4. Critério de conclusão

A Etapa 2 somente poderá ser declarada testada/concluída após:
1. tipos públicos V2 compilarem sob configuração reproduzível;
2. testes de parsing e validação Record/Event passarem contra os schemas V0.3 e fixtures existentes;
3. CI executar os gates V2 com resultado verificável;
4. exports e testes V1 permanecerem preservados, com falhas legadas relatadas separadamente;
5. relatório registrar arquivos, comandos, resultados e limites.

A aprovação da implementação não equivale a encerramento do achado F-01, que permanece aberto até comprovação de conformidade entre contrato, runtime integrado e consumidores.

## 5. Registro de execução

Os artefatos de implementação, evidências de CI e histórico da execução são apontados no CHAT-036 e no relatório de validação da Etapa 2. A existência de código não será confundida com liberação operacional.
