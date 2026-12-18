# HNK Practice — First Journey V0

**Status:** Draft for product review  
**Journey name:** Portal HNK — Chegada e primeira prática  
**Primary entry:** Portal HNK  
**Duration:** Flexible; no required timer or fixed session length  
**Platform target:** Responsive browser experience in `apps/web`

## 1. Journey outcome

A person arrives at the Portal HNK, understands that there is no required pace, chooses one area that matters now, performs one small meaningful practice, and can close or pause without pressure. The user returns to the portal with eligible, non-sensitive progress preserved locally, if they chose to save it. Private reflection is not persisted in the first implementation slice; see ADR-002.

The first journey validates orientation, choice, practice flow, user control, and local continuity. It does not attempt to validate spiritual maturity, guarantee personal outcomes, or prove every HNK domain is already implemented.

## 2. Entry state — Portal HNK

The portal opens with a concise welcome:

> **Bem-vindo ao Portal HNK.**  
> Escolha um caminho para este momento. Você pode seguir no seu ritmo, pausar ou voltar quando quiser.

Primary actions:
- **Começar uma prática**
- **Explorar áreas do HNK**
- **Retomar** — shown only when a resumable local session exists.

Secondary access:
- Biblioteca de práticas.
- Minha jornada (local progress and preferences).
- Privacidade e dados.

Do not show a streak, missed-day warning, countdown, compulsory checklist, or guilt-based message.

## 3. Step-by-step flow

### Step 1 — Chegada

**User sees:** A short orientation and the three main actions.

**User can:** Start, explore, resume, or leave.

**System behavior:** No account is required. Do not request health history, personal trauma, private spiritual experiences, or sensitive identity information.

**Acceptance:** A first-time user can identify how to begin without reading a long explanation.

### Step 2 — Escolha do caminho

**Prompt:** “O que você gostaria de cultivar agora?”

Initial choices:
1. Espiritualidade cristã
2. Estudo bíblico
3. Estudo kardecista
4. Reflexão e autoconhecimento
5. Conhecimento e aprendizagem
6. Desenvolvimento profissional
7. Criação HNK

Each choice has a plain-language description and its source/tradition label. The user may choose **Ainda não sei — mostrar uma prática simples**.

**Important distinction:** Christian biblical study and Kardecist study are separate paths. A comparative study may be offered later as a clearly labeled activity, never as an implicit blend.

**Acceptance:** The user can choose one path or ask for a simple suggestion; no path is preselected on the user's behalf.

### Step 3 — Intenção e duração flexível

**Prompt:** “O que seria útil neste momento?”

The user may choose a simple intent such as:
- aproximar-se de Deus;
- compreender um texto;
- aprender algo;
- organizar uma ideia;
- refletir;
- criar ou avançar em um projeto;
- apenas começar.

Duration is not a required field. The interface may say:

> **Sem tempo definido.** Faça o que couber neste momento. Você pode encerrar quando quiser.

A practice may show an optional estimate (for example, “breve” or “aprofundamento”), but the user must never be blocked by a duration choice.

**Acceptance:** The user can proceed without selecting minutes or starting a timer.

### Step 4 — Apresentação da prática

A practice card/detail view contains:
- stable practice ID and version;
- title and domain;
- purpose;
- source/foundation and provenance reference, where applicable;
- clear instructions;
- optional materials;
- optional short path and deeper path, if both are editorially approved;
- pause/close guidance;
- optional reflection prompt, only if the implementation can clearly present it as ephemeral until ADR-002 security gates pass; otherwise omit it from the first slice.

For a biblical practice, the content architecture must preserve the HNK-MAV study sequence:
1. **Teológico-Espiritual:** foundational analysis, including textual, linguistic, historical, and theological grounding as applicable.
2. **Terapêutico-Devocional:** official individual reading, reflection, and spiritual application.
3. **Focado para Espiritualidade:** concise support material for a preacher or short talk of up to 20 minutes.

The theological-spiritual study grounds the other two. A short practice may select a small portion of an approved study, but it must not rewrite or weaken the underlying biblical meaning.

For Kardecist study, identify its own source and framework. Do not label it biblical canon or merge its claims with Christian doctrine.

### Step 5 — Prática

The user follows one clear action. Examples depend on the selected domain:
- Christian spirituality: a voluntary prayer or quiet contemplation centered on Jesus.
- Biblical study: read a selected passage and consult the approved study model.
- Kardecist study: read a sourced excerpt and note the author's claim separately from personal interpretation.
- Reflection: respond to an optional, non-diagnostic prompt.
- Learning: study one concept and explain it in the user's own words.
- Professional development: define one small next action.
- HNK creation: sketch, describe, or organize one idea with its source and current approval state.

The interface provides:
- **Continuar**
- **Pausar**
- **Encerrar por agora**

No action is scored as proof of spiritual advancement. No practice is failed because the user stops early.

### Step 6 — Reflexão opcional

**Prompt:** “Deseja registrar algo sobre esta prática?”

Choices:
- Escrever uma nota temporária nesta sessão, se o recurso estiver explicitamente identificado como **não salvo**.
- Apenas concluir, sem escrever.
- Voltar à prática.
- Encerrar agora.

Until the identity, encryption, and recovery gates in ADR-002 are implemented and tested, do not persist private reflection. If an ephemeral field is offered, warn clearly before entry that its contents will be lost when the session ends or the page is closed. Prefer omitting the field from the first technical slice. No reflection text is sent to telemetry, analytics, agent context, or remote storage in MVP.

Do not ask the user to disclose clinical details or sensitive personal history.

### Step 7 — Encerramento

Show a neutral close:
- “Prática encerrada.”
- “Você pode voltar quando quiser.”
- Optional summary of the practice title, source, and whether the user chose to save local progress.

Actions:
- **Voltar ao Portal HNK**
- **Continuar explorando**
- **Retomar depois** (only if local session state supports it).

Do not award a spiritual rank, infer a psychological condition, or compare the user with others.

## 4. Portal information architecture V0

Primary navigation:
- **Portal**
- **Práticas**
- **Biblioteca**
- **Minha jornada**
- **Privacidade**

Portal content order:
1. Welcome and no-pressure promise.
2. Start a practice.
3. Resume a local session, if present.
4. Explore practice domains.
5. Recently opened or saved practices, if local data exists.
6. Privacy and data controls.

Keep the initial portal visually calm and compact. Avoid overwhelming the user with the full CODEX architecture.

## 5. Minimal local data model (proposal)

This is a product-level proposal, not a confirmed schema or implementation.

- `practiceId`: stable canonical identifier.
- `practiceVersion`: content version.
- `domainId`: selected domain.
- `sessionId`: locally generated session identifier.
- `status`: `not_started | in_progress | paused | completed`.
- `currentStepId`: current step, if applicable.
- `startedAt` / `updatedAt`: local timestamps.
- No `reflectionText` field in the generic progress record. Private reflection persistence is blocked until ADR-002 gates pass.
- `sourceRefs`: canonical or bibliographic references.
- `userPreferences`: minimal local preferences only.

No health profile, diagnosis, medication list, clinical notes, credentials, or sensitive identity fields are required.

## 6. Privacy and security requirements

- Local-first; no account or remote sync required.
- Private reflection is not persisted in the first implementation slice. Any temporary input must be explicitly ephemeral and must not be written to browser storage, progress records, telemetry, analytics, agent context, or remote services.
- Do not include personal notes in Git commits, GitHub issues, bug reports, or telemetry.
- Do not send reflection text to an AI agent or external service in MVP.
- Export/import in the first slice covers only the non-intimate progress dataset. Do not include private reflection.
- Provide a clear local-data deletion control with confirmation.
- If multi-device sync is added later, require a separate security design, explicit opt-in, and client-side encryption for intimate data before remote transmission.
- Do not claim that local browser storage is equivalent to encrypted vault storage; document its actual protection limits.

## 7. Accessibility and interaction requirements

- Mobile-first responsive layout.
- Keyboard-operable controls and visible focus.
- Semantic headings and labels.
- Readable text and contrast.
- No time-based interaction that expires.
- No motion or sound required to complete a practice.
- Preserve a user's place when pausing or navigating back, where feasible.

## 8. Acceptance criteria

The first journey is accepted when:
1. The Portal HNK is the primary entry.
2. A new user can begin without creating an account.
3. The user can choose a domain or request a simple suggestion.
4. The user can continue without selecting a duration.
5. Practice content exposes purpose, source, and clear instructions.
6. Christian and Kardecist study paths remain distinct and explicitly sourced.
7. A user can pause, shorten, skip optional reflection, or end without penalty.
8. Private reflection is not persisted in the first slice; any temporary field is clearly marked ephemeral and excluded from all storage and telemetry.
9. A resumable session survives a browser reload on the same device, subject to storage availability.
10. The user can return to the Portal HNK at the end.
11. No unsupported agent/runtime capability is presented as implemented.
12. The flow works on mobile and desktop layouts and passes accessibility checks.

## 9. Events and observability

Permitted MVP product events should be minimal and must not include user-entered text:
- `portal.opened`
- `practice.list_viewed`
- `practice.started`
- `practice.paused`
- `practice.resumed`
- `practice.completed`
- `practice.ended_early`
- `backup.exported`
- `backup.imported`

These event names are proposals. Before implementation, audit the existing telemetry and evidence contracts. If analytics would require remote transmission or identify the user, omit it from MVP. Local state transitions may be tested without collecting analytics.

Keep separate:
- **ACTION:** what the user selected or did;
- **OBSERVATION:** what the application directly recorded;
- **RESULT:** the resulting application state;
- **INTERPRETATION:** meaning assigned by the user or an authorized HNK process;
- **SOURCE/CANON REF:** the relevant versioned source.

An application event is not proof or disproof of the HNK ontology. It is a record of what the software observed or changed.

## 10. Open decisions for ADR and implementation audit

1. Which existing CODEX practice/session contract is the correct source of truth?
2. Can `@hnk/practice-contract` and current quest/journey runtime express the proposed steps without a second engine?
3. What IndexedDB wrapper and migration mechanism already exist?
4. Is the existing vault contract suitable for local-only private reflections, or does it assume a different security boundary?
5. Which content schemas preserve HNK-MAV's three study models and separate Kardecist sources?
6. What offline behavior is already supported by `apps/web`?
7. Which hosting target passes a deployment spike without destabilizing the existing Next.js app?

## 11. State boundary

This document specifies a proposed experience. It does not claim that the portal, local persistence, offline mode, privacy controls, or any agent integration are already implemented.

Implementation states must be tracked independently:
`SPECIFIED → MODELED → IMPLEMENTED → TESTED → RELEASED → OPERATIONAL`.
