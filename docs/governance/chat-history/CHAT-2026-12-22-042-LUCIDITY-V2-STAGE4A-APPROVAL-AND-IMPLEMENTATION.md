# CHAT-042 — Aprovação e início da Etapa 4A Lucidity V2

- Data: 2026-12-22
- Elemento CODEX: Lucidity V2 — Bridge + Telemetry V2
- Estado: AS RECEBIDO; DEC-014 REGISTRADA; IMPLEMENTAÇÃO EM ANDAMENTO
- Repositório: bibliahnkmav/codex-hnk-project

## 1. Decisão

O proprietário respondeu AS à proposta da Etapa 4A. A autorização está formalizada em DEC-2026-12-22-014 e cobre apenas Bridge/Telemetry V2, integração Claim Dossier/Human Evidence Review Gate, Store, testes, documentação e CI.

## 2. Evidência e regra semântica

A inspeção direta confirmou que Claim Dossier organiza relevância, lacunas e conflitos e declara não estabelecer verdade, causalidade, prova metafísica ou cânon. Human Evidence Review Gate admite quatro outcomes humanos e mantém decisão de máquina e promoção automática de cânon como false.

O contrato Record V2 não possui kind CLAIM. O mapeamento aprovado usa UNRESOLVED/NOT_ASSESSED/NONE até avaliação apropriada, sem inferência. A referência ao dossier original preserva campos sem representação direta. Decisão de autoridade exige TW, sinal explícito, identificador, timestamp e canonRef; não há defaults.

O mapeamento está em docs/architecture/LUCIDITY_V2_BRIDGE_SEMANTIC_MAPPING_V0.1.md.

## 3. Limites

V1 preservada; schemas V0.3 intactos; sem API, UI, consumidores, migração, dual-write, rollout ou desativação V1. Etapas 4B e 5 continuam sem autorização. F-01 permanece aberto até prova de integração sistêmica completa.

## 4. Execução

Implementação em branch própria, com PR para main e CI identificável. Este registro será atualizado com resultados reais, arquivos, limitações e gates pendentes.
