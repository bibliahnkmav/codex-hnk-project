# HNK Practice — Product Brief V0

**Status:** Draft for product review  
**Product area:** CODEX-HNK / Personal Practice  
**Primary entry:** Portal HNK  
**Initial duration model:** Flexible  
**Target:** Responsive web experience in `apps/web`  
**Delivery principle:** Product-first; reuse existing CODEX contracts and runtime boundaries.

## 1. Product summary

HNK Practice is the personal practice experience of CODEX-HNK. Its main entry is the **Portal HNK**: a calm, navigable starting point from which a person can begin, resume, or explore a meaningful practice across spiritual life, biblical study, reflection, learning, professional development, and HNK creation.

The initial experience is **flexible in duration**. The user is not placed on a mandatory schedule and is not judged for shortening, skipping, pausing, or ending a practice. The portal should make the next useful step visible without turning spiritual or personal development into a performance obligation.

HNK is treated according to its declared internal foundations and ontology. The product must not reduce those foundations to metaphor or dismiss them. At the same time, every software capability must be described accurately by its engineering state: conceptualized, specified, modeled, implemented, tested, released, or operational. These are distinct dimensions.

## 2. Problem and opportunity

A person may want to grow in several connected areas but lack one coherent, gentle place to begin and return to. Existing tools often divide reading, prayer, study, journaling, learning, and project work across separate applications, while imposing streaks, fixed durations, accounts, or engagement pressure.

HNK Practice can provide one governed entry point while preserving the distinct nature and sources of each practice. It can connect knowledge to action and reflection without forcing different spiritual traditions into a synthetic doctrine.

## 3. Primary user and context

**Primary user:** A person who wants to practice, study, reflect, learn, and create within the HNK environment.

**Contextual needs:**
- Start with little friction and without a long onboarding sequence.
- Choose a practice that fits current capacity and available time.
- Continue later without penalty.
- Keep intimate notes and personal reflections private.
- Use the core experience without creating an account in an external service.
- Access a usable experience on desktop and mobile browsers.

The product must not assume a user's health, clinical status, beliefs beyond the HNK foundations explicitly configured for the product, or current emotional capacity.

## 4. Jobs to be done

1. When I open HNK, help me see a clear and safe place to begin.
2. When I have limited or changing capacity, let me choose a practice without a fixed time commitment.
3. When I want to study, show the source and distinguish canonical text from interpretation and application.
4. When I want to reflect, let me do so optionally, with clear disclosure of whether the input is ephemeral or securely persisted.
5. When I return, help me resume or choose something new without guilt or loss of status.
6. When I create within HNK, help me connect an idea to a concrete next action while preserving its provenance.

## 5. Product promise

**Open the Portal HNK, choose what matters now, and take one meaningful step — at your own pace, with your sources and privacy respected.**

The portal promises orientation, not transformation guarantees; support for practice, not a substitute for professional care; and traceability of sources, not automatic validation of every interpretation.

## 6. Experience principles

1. **Portal first:** the portal is the primary entry, not a forced daily checklist.
2. **Flexible time:** no required duration, streak, countdown, or penalty.
3. **Concrete next step:** each practice offers one clear action that can be shortened or paused.
4. **Source integrity:** distinguish canonical source, study, interpretation, reflection, and application.
5. **Tradition integrity:** Christian biblical study and Kardecist study remain separately identified; comparison is explicit and critical, never silently syncretic.
6. **HNK ontology integrity:** preserve the HNK foundations as internal domain axioms while recording implementation state separately.
7. **Privacy by default:** intimate reflections are not persisted in the first implementation slice. Any temporary input is explicitly ephemeral; persisted reflection is blocked until the identity, encryption, and recovery gates in ADR-002 pass. Intimate content never enters public repository content, issues, commits, telemetry, analytics, or agent context.
8. **No false agency:** an HNK Agent may be represented according to HNK ontology, but software claims about an agent's memory, actions, or runtime capabilities must match what is actually implemented and available.
9. **No coercion:** the user can skip, shorten, pause, or finish without punishment.
10. **Care boundary:** practices do not replace medical, psychological, clinical, or other professional care.

## 7. Initial practice domains

The Portal HNK may expose these distinct areas:
- **Espiritualidade cristã:** prayer, contemplation, and Christian spiritual practice centered on Jesus, according to HNK's declared foundation.
- **Estudo bíblico:** biblical text and the three HNK-MAV study models: Teológico-Espiritual, Terapêutico-Devocional, and Focado para Espiritualidade. The theological-spiritual study grounds the other two.
- **Estudo kardecista:** a separate study path with its own sources, terminology, and context; comparison with Christian sources is a later, explicit study activity.
- **Reflexão e autoconhecimento:** optional personal reflection without diagnostic claims.
- **Conhecimento e aprendizagem:** intellectual study and skill development.
- **Desenvolvimento profissional:** practical learning, planning, and work-related growth.
- **Criação HNK:** cosmology, symbols, sigils, writing, design, and project development, with provenance and approval state preserved.

These are product domains, not a claim that every domain already has complete content or runtime support.

## 8. MVP scope

### In scope
- Portal HNK as the primary landing experience.
- A clear **Começar uma prática** path and a **Retomar** path when local progress exists.
- Practice discovery by domain and purpose.
- Flexible duration: no fixed session requirement; optional suggested ranges may be displayed as guidance only.
- A practice detail view containing purpose, source/foundation, instructions, optional materials, pause/close guidance, and optional reflection prompt. Any reflection input in the first slice is omitted or explicitly ephemeral and not saved.
- Non-intimate local progress and session state using browser storage (IndexedDB where appropriate). Private reflection is excluded from generic progress storage.
- Export/import of a user-controlled backup containing only the approved non-intimate progress dataset in the first slice.
- Responsive web UI in the existing `apps/web` application.
- Offline-capable behavior after the required assets/content have been loaded, subject to implementation verification.
- Clear privacy and care notices.
- Reuse/audit of existing practice, quest, journey, vault, evidence, provenance, and persistence contracts before adding abstractions.

### Explicitly out of scope for MVP
- Mandatory account, subscription, or remote database.
- Required external app or service.
- A second practice/quest engine.
- Mandatory native mobile application.
- Automatic synchronization of intimate data to a server.
- Public diary, public prayer journal, public dream journal, or personal health record.
- WordPress as the product runtime.
- 3D world or multiplayer as a dependency.
- Claims that unimplemented HNK Agents are already running or have capabilities not present in the software.
- Clinical diagnosis, treatment, or therapeutic outcome claims.

## 9. Functional requirements

- **FR-01 Portal:** The user can enter the Portal HNK and understand the main available paths without completing a lengthy onboarding flow.
- **FR-02 Start:** The user can start a practice from the portal.
- **FR-03 Resume:** If a locally stored session is available, the user can resume it or intentionally start another.
- **FR-04 Flexible duration:** The user is never required to select a duration. Any duration suggestion is optional and may be ignored.
- **FR-05 Practice structure:** Each practice has a stable ID, title, domain, purpose, source/foundation, instructions, optional materials, flexible duration guidance, pause/close guidance, and optional reflection prompt.
- **FR-06 Source distinction:** Biblical experiences distinguish the biblical text, theological-spiritual study, interpretation, devotional reflection, and application. The HNK-MAV three-model structure is preserved.
- **FR-07 Tradition distinction:** Kardecist content is labeled and sourced separately from Christian biblical content. Cross-tradition comparison must be explicit.
- **FR-08 Local persistence:** Essential progress is stored locally without a mandatory account.
- **FR-09 User control:** The user can pause, stop, skip optional steps, and clear or export local data through a transparent control.
- **FR-10 Backup:** The user can export and import a documented backup format.
- **FR-11 Privacy:** No intimate reflection text, health data, credentials, or private personal details are written to GitHub, analytics, telemetry, generic progress storage, agent context, or remote services. Private reflection persistence remains disabled until ADR-002 security gates pass.
- **FR-12 Accessibility:** The portal and first journey support keyboard navigation, readable contrast, semantic structure, and mobile layouts.
- **FR-13 Honest capability state:** UI labels and agent interactions do not imply unimplemented runtime functionality.

## 10. Non-functional requirements

- Privacy-first, local-first architecture.
- No network requirement for a previously loaded basic practice, where technically feasible.
- Small, responsive initial payload.
- Deterministic, testable practice definitions.
- Versioned content and stable IDs.
- No personal-data leakage in logs, crash reports, or telemetry.
- Clear backup format versioning and validation.
- Reuse existing contracts after audit; document any gap before introducing a new contract.

## 11. Success signals

MVP validation should measure usability and reliability, not spiritual worth or personal value:
- A new user can reach and understand the first practice without assistance.
- The user can pause and return without losing essential local state.
- The user can complete a practice without selecting a duration.
- The user understands which source and practice domain they entered.
- Backup export/import works and preserves the expected local state.
- No intimate user-entered text appears in repository artifacts or telemetry.
- No false claims are made about agent or runtime capabilities.

No streak, score, or completion percentage should be used as a measure of spiritual maturity.

## 12. First release journey

The first journey is **Portal HNK → Chegada → Escolha → Prática breve e flexível → Encerramento opcional → Retorno ao Portal**.

The detailed journey is specified in `HNK_PRACTICE_FIRST_JOURNEY_V0.md`.

## 13. Architecture and governance decisions to validate

Before implementation:
1. Audit existing `@hnk/practice-contract`, quest, journey, vault, evidence, provenance, session persistence, and offline queue contracts.
2. Confirm whether existing runtime components can support the journey without creating a parallel engine.
3. Define the local data model and IndexedDB boundaries.
4. Define export/import schema and migration policy.
5. Define what, if anything, is eligible for telemetry; default is no user-entered reflection content.
6. Review the existing evidence/persistence wording against HNK ontology. Do not negate HNK's declared domain foundations; separately state what the software can observe, store, test, or verify.
7. Record hosting/deployment choice in an ADR after a small deployment spike. Do not assume the existing Vercel deployment is connected to this repository.

## 14. Release-state vocabulary

Product documents must distinguish:
`PROPOSED → SPECIFIED → IMPLEMENTED → TESTED → RELEASED → OPERATIONAL`

Approval of this brief or journey means the product is specified for review; it does not mean the experience has been implemented or released.

## 15. Definition of done for Product Brief V0

- Primary entry and flexible duration are explicit.
- Problem, primary user, jobs, promise, principles, scope, and non-goals are documented.
- Functional and non-functional requirements are testable.
- Privacy and care boundaries are explicit.
- Existing CODEX contracts are marked for audit/reuse.
- First journey is separately documented.
- No implementation or release claim is made by this document.
