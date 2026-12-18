# DAY 001 — Canonical Amendment V1

Status: `APPLIED_IN_WORKING_REPOSITORY__VALIDATION_PENDING`  
Operational source repository: `bibliahnkmav/codex-hnk-project`  
Target path: `canon/capitulo-01-kether/dia-001.md`  
Applied source blob: `6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366`  
Scope: `middle-ordalia` only  
Approval: project owner approved application of the exact 26-word replacement on 2026-12-18.  
Write status: amendment applied to the owner-designated operational source in this repository. The former external repository remains a read-only provenance reference.
Protocol: preserve the 705-word counted core and the 137/72/26 pillar discipline.

## Reason

The current Middle Pillar Ordália makes a vocal recording sound mandatory and ties that recording to an additional 150 XP. The frozen Day 001 product contract requires the vocal practice itself, makes recording opt-in, and awards exactly one idempotent +150 XP event on first canonical completion.

This amendment changes no metaphysical doctrine and does not alter the other eight counted blocks.

## Replace the 26-word Middle Ordália

Current counted block:

> Valide agora o seu primeiro registro vocal de glossolália no cofre criptografado do aplicativo HNK para receber mais cento e cinquenta pontos de experiência do Codex.

Proposed counted block — **26 words**:

> Registre, se desejar, sua prática vocal no cofre criptografado do HNK; a gravação é opcional, e a conclusão do Dia não depende dela nem de intensidade.

## Invariants after amendment

- `middle-ordalia` remains exactly 26 words under the HNK structural counter.
- Day 001 counted core remains 705 words.
- Voice practice remains part of the Middle Pillar execution.
- Recording remains optional and explicit opt-in.
- No automatic upload or transcription is introduced.
- Private audio, when saved, belongs to the encrypted Vault path.
- Recording grants no XP.
- Day 001 first canonical completion remains exactly +150 XP and idempotent.
- No subjective phenomenon or intensity becomes a completion requirement.

## Release action

The amendment has been applied to the operational source. Synchronized artifacts have been updated in this branch; validation remains required:

1. canonical source Git blob SHA;
2. `day-001.canon-blocks.json` block hash for `middle-ordalia`;
3. Quest/evidence/completion source bindings that pin the old source SHA;
4. `day-001.checksums.json`;
5. raw-source Golden Gate verification.

The project owner approved this exact amendment. It is now present in the operational canonical source and synchronized artifacts. `EDITORIAL-001-VOICE` is resolved at the editorial/source synchronization layer; runtime, automated validation and end-to-end behavior remain subject to verification.
