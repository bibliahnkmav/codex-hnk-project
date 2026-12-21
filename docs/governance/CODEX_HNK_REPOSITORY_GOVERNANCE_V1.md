# CODEX-HNK — Repository Governance V1

**Decision owner:** project owner of HNK (owner declaration recorded in the project conversation on 2026-12-18).  
**Operational repository:** `bibliahnkmav/codex-hnk-project`  
**Effective scope:** CODEX-HNK development, Day-by-Day implementation, canonical content maintained in this repository, product documentation and release records.

## 1. Governing decision

The project owner has directed that CODEX-HNK continue exclusively under this account and within repositories accessible to this account. The project will not request written authorization from another GitHub account as a prerequisite for continued development.

For operational purposes, `bibliahnkmav/codex-hnk-project` is the working and canonical source repository from this decision forward. Changes are to be authored, reviewed, versioned and validated here.

## 2. Authority and technical access

The HNK project owner's editorial and product decisions govern the project's direction and content. GitHub integration permissions are technical capabilities of a connected account and do not determine the owner's project authority.

This document records the owner's governance decision; it does not claim administrative control over any separate GitHub organization or repository.

## 3. Provenance and migration

The former reference repository `Tehkne-Solutions/hnk-codex-365` may be cited as historical/read-only provenance where its contents were retrieved and verified. It is not the operational write target under this governance decision.

When source material is migrated:
- preserve the prior source repository, path, version and blob SHA as provenance;
- record the migration in the relevant editorial reconciliation;
- make all new edits in this operational repository;
- update dependent manifests, runtime projections and checksums from the actual committed source;
- never imply that a commit in this repository changed the former repository.

## 4. Canonical content and editorial control

Canonical text changes require explicit project-owner approval. The approved Day 001 `middle-ordalia` amendment is the first application under this governance decision. Its prior wording remains recoverable through Git history and the provenance record.

Canonical source, block manifest, runtime projection, quest definition and checksum index must remain synchronized. A source edit is not release-ready until structural checks and relevant automated/runtime validation have been performed.

## 5. Preservation and security

Existing CODEX architecture, Day experiences, history, decisions and documentation are to be preserved unless an explicit change is approved. Public repositories must not contain private diaries, prayers, dreams, health information, credentials, personal secrets or other private user content.

## 6. Status boundary

Repository governance and source migration do not by themselves establish that Day 001 is deployed, operational in production, fully tested or accepted by the user. These remain separate release gates and must be reported truthfully.

## 7. Change control

Any future change to the operational repository, ownership model, canonical source location or editorial authority must be explicitly recorded by the project owner.

## 8. Conversation records and continuity

By explicit owner direction recorded on 2026-12-21, every conversation containing CODEX-HNK project work must be consolidated into a durable record under `docs/governance/chat-history/`. Records must preserve requests, analysis, proposals, approvals/rejections, decisions, work performed, affected files, commits, limitations, pending items and next steps. Proposals must remain distinguishable from approved decisions.

When a conversation changes a normative or technical decision, update the corresponding official document and central decision index where applicable; a chat record is historical evidence and does not replace normative documentation.

A work stage is not considered persisted or complete until its repository commit is confirmed and the owner is given the file paths, links and commit identifier. If publication fails, the stage remains open and the failure must be disclosed. On resumption after interruption, reconstruct and publish the available conversation record before advancing.

Records must be faithful and sufficiently complete for continuity. Never fabricate unavailable transcript text or claim full transcript preservation without access to it. Credentials, tokens, passwords, private keys and unnecessary sensitive personal or third-party data must be redacted or minimized before publication; any redaction must be noted. These safeguards do not permit silent removal of project decisions or technical work.

This is a documented publication workflow, not a claim of automatic real-time synchronization. Publication remains subject to available tools and permissions. Existing repository boundaries remain unchanged: this governance does not authorize writes to the independent HNK-MAV Bible repository or HNK-KODE.
