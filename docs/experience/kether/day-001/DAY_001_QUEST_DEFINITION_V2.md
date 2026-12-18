# HNK CODEX — DAY 001 QUEST DEFINITION V2

**Status:** APPROVED PRODUCT DESIGN / 528 Hz ACTIVE / THETA-432 EXPERIMENTAL AND DISABLED FOR DAY 001 PRODUCTION  
**ID:** `HNK-KETHER-D001-V2`  
**Completion Contract:** `HNK-KETHER-D001-COMP-V2`  
**Canonical Source:** `bibliahnkmav/codex-hnk-project/canon/capitulo-01-kether/dia-001.md`  
**Canonical Source SHA:** `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366`  
**XP:** `+150`  
**Sephirah:** Kether  
**World:** Atziluth  
**Angel:** Vehuiah  
**Tracks:** `TEURG-101`, `COMP-101`, `BIO-101`

## 1. Freeze incorporado

Esta versão incorpora as decisões aprovadas:

1. **Universal Entry + identidade canônica declarada.** O aplicativo não exige adesão prévia para acesso, mas não esconde a moldura teológica do HNK.
2. **Meaning Anchor é contexto global de perfil**, não evidência do Day 001.
3. **Prática vocal é obrigatória; gravação é opcional e privada.**
4. **528 Hz é tratado como operador ritual independente** conforme a Ordália de Jachin.
5. **432/438 Hz / Theta permanece experimental no Day 001:** o mapeamento HNK de 6 Hz é preservado como decisão de produto, mas o playback está desabilitado para produção até validação técnica.
6. **Completion Contract V2** exige execução dos três atos, retornos, Ordália de Boaz, Espelho e confirmação voluntária.
7. **Safety Guidance acompanha o Canon** quando necessário, sem se passar por texto canônico.
8. **HNK-EP-1.1 é visível na interface** através de anotações E1–E5 e `OPERATIONAL_HYPOTHESIS`.

## 2. Vozes

- `CANON`: texto canônico vindo do bundle sincronizado.
- `GUIDE`: tradução pedagógica e mediação.
- `GUIDE_SAFETY`: orientação de segurança operacional.
- `SYSTEM`: estado, timers, sync, XP e progressão.
- `USER`: registros privados e respostas.

A plataforma não funde silenciosamente essas vozes.

## 3. Fluxo V2

```text
AVAILABLE
→ THRESHOLD
→ ORIENTATION
→ CANONICAL_IDENTITY_NOTICE
→ KETHER_REVEAL
→ JACHIN_READING
→ JACHIN_PRACTICE (10:00)
→ RITUAL_TONE_528
→ JACHIN_RETURN
→ BOAZ_READING
→ BOAZ_SAFETY_OVERLAY
→ BOAZ_PRACTICE (05:00)
→ BOAZ_ORDALIA (3 distrações → Vault)
→ BOAZ_RETURN
→ MIDDLE_READING
→ MIDDLE_VOICE_PRACTICE (03:00)
→ MIDDLE_RETURN
→ PHENOMENOLOGY
→ SOUL_MIRROR
→ CORRESPONDENCE_REVEAL
→ EVIDENCE_PENDING
→ COMPLETE (+150 XP)
→ KETHER_FIRST_SPARK (Vehuiah 1/5)
```

## 4. Contrato de conclusão V2

A primeira conclusão exige:

### Jachin
- sessão iniciada;
- prática concluída;
- retorno confirmado;
- operador ritual 528 Hz iniciado.

### Boaz
- sessão iniciada;
- prática concluída;
- três distrações registradas no Vault;
- contagem estruturada `>= 3`;
- retorno confirmado.

### Caminho do Meio
- prática vocal concluída;
- gravação **não** obrigatória;
- retorno confirmado.

### Espelho
- parte estruturada concluída;
- texto livre, quando houver, permanece no Vault.

### Fechamento
- confirmação voluntária;
- contrato `HNK-KETHER-D001-COMP-V2`;
- XP canônico idempotente `+150`.

Nenhum fenômeno subjetivo específico é requisito de conclusão.

## 5. Episteme no runtime

O Quest Renderer deve conseguir mostrar, de forma discreta:

- `E1` — instrumental;
- `E2` — psicofisiológico/comportamental;
- `E3` — fenomenológico;
- `E4` — tradicional/teúrgico;
- `E5` — teológico;
- `OPERATIONAL_HYPOTHESIS` quando uma alegação ainda não possui confirmação externa suficiente.

O objetivo não é reduzir o HNK a simbolismo, mas impedir que domínios distintos sejam confundidos.

## 6. Privacidade

Nunca entram em analytics em claro:

- texto do Espelho;
- três distrações;
- conteúdo de oração;
- objeto concreto da fé;
- gravação vocal;
- sonhos;
- interpretações pessoais.

A gravação vocal, quando escolhida, permanece local e cifrada antes de qualquer sync.

## 7. Release blockers

### `EDITORIAL-001-UNIVERSAL-ENTRY`
Atualizar o enquadramento global/Capítulo 0 para compatibilizar Porta Universal com identidade teológica explícita.

### `EDITORIAL-001-VOICE`
Atualizar a Ordália do Caminho do Meio para tornar obrigatória a prática vocal, mas opcional o arquivo de áudio, mantendo a matriz editorial de 26 palavras.

### `AUDIO-001-THETA-432-VALIDATION`
O mapeamento de produto está documentado (432 Hz à esquerda, 438 Hz à direita, diferença de 6 Hz), sem atribuí-lo ao Canon. O perfil permanece experimental e fora do payload de produção do Day 001. Antes de habilitar playback, validar hash/render, frequências reais por canal, fones, volume, pausa, parada imediata e compatibilidade navegador/dispositivo.

### `BACKEND-001-COMPLETION-V2`
Fazer `complete_codex_day(...)` validar um `completion_contract_id` versionado.

## 8. Estado dos perfis de áudio

- `RITUAL_TONE 528 Hz`: operador principal de Jachin, ativo no Day 001, início manual e volume sob controle do usuário.
- `HNK-THETA432-BINAURAL-V1`: mapeamento técnico preservado para rastreabilidade; no Day 001 é experimental, não integra o payload de produção e não pode ser iniciado pelo usuário até a validação indicada no blocker `AUDIO-001-THETA-432-VALIDATION`.
- O perfil compartilhado e seu runtime permanecem no repositório para usos governados separadamente; esta decisão não altera a composição de áudio de outros Days.

## 9. Regra de publicação

O Day 001 pode ser implementado e testado como Golden Day V2.

**Não deve ser publicado como experiência canônica final enquanto os blockers editoriais e de áudio acima permanecerem abertos.**
