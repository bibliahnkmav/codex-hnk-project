import test from "node:test";
import assert from "node:assert/strict";
import { QuestRuntime } from "../.test-build/runtime.js";
import { QuestRegistry } from "../.test-build/registry.js";
import { ExperienceDirector } from "../.test-build/experience-director.js";
import { assertQuestRendererCoverage } from "../.test-build/renderer-registry.js";

const phase = (id, type = "READ", required = true) => ({
  id,
  type,
  source: { kind: "PLATFORM_EXPERIENCE" },
  required_for_completion: required,
});

const practice = (phases) => ({
  id: "practice.test.first",
  kind: "hnk.practice_definition",
  phases,
  runtime: {},
});

const dayQuest = (phases) => ({
  id: "quest.day.test",
  kind: "hnk.quest_definition",
  version: "1.0.0",
  status: "PUBLISHED",
  day: 1,
  title: "Day test",
  canonical: {
    source_sha: "test-source-sha",
    xp: 0,
    sephira: "KETHER",
    world: "ATZILUTH",
    angel: "TEST",
    tracks: [],
  },
  runtime: {
    entry_state: "ACTIVE",
    completion_state: "COMPLETE",
    resumable: true,
    offline_first: true,
  },
  phases,
});

test("generic practice runs without Day or canonical fields and completes locally", () => {
  const definition = practice([phase("read"), phase("observe")]);
  assert.equal("day" in definition, false);
  assert.equal("canonical" in definition, false);

  const director = new ExperienceDirector(definition);
  assert.equal(director.getDefinition().kind, "hnk.practice_definition");

  const runtime = new QuestRuntime(definition);
  assert.equal(runtime.start().currentPhaseId, "read");
  assert.equal(runtime.completePhase("read").currentPhaseId, "observe");

  const pending = runtime.completePhase("observe");
  assert.equal(pending.runState, "EVIDENCE_PENDING");
  assert.equal(pending.currentPhaseId, undefined);

  const completed = runtime.confirmLocalCompletion();
  assert.equal(completed.runState, "COMPLETE");
  assert.deepEqual(completed.completedPhaseIds, ["read", "observe"]);
});

test("local completion rejects a pending snapshot with missing required phases", () => {
  const runtime = new QuestRuntime(practice([phase("required")]));
  runtime.restore({
    runState: "EVIDENCE_PENDING",
    completedPhaseIds: [],
  });
  assert.throws(() => runtime.confirmLocalCompletion(), /Required phases still missing: required/);
});

test("local completion cannot bypass a generic completion phase", () => {
  const definition = practice([
    phase("read"),
    phase("server-completion", "COMPLETION"),
  ]);
  const runtime = new QuestRuntime(definition);
  runtime.restore({
    runState: "EVIDENCE_PENDING",
    completedPhaseIds: ["read"],
  });
  assert.throws(
    () => runtime.confirmLocalCompletion(),
    /quest_local_completion_cannot_bypass_completion_phase/,
  );
});

test("Day definitions retain the server completion boundary", () => {
  const definition = dayQuest([
    phase("read"),
    phase("completion", "COMPLETION"),
  ]);
  const registry = new QuestRegistry([definition]);
  assert.equal(registry.requireDay(1).id, definition.id);

  const runtime = new QuestRuntime(definition);
  runtime.start();
  runtime.completePhase("read");
  assert.equal(runtime.snapshot().runState, "EVIDENCE_PENDING");
  assert.throws(() => runtime.confirmLocalCompletion(), /not_allowed_for_day_definition/);
  assert.equal(runtime.confirmServerCompletion().runState, "COMPLETE");
});

test("Day registry continues to reject a Day-independent practice", () => {
  const registry = new QuestRegistry();
  assert.throws(() => registry.register(practice([phase("read")])), /Invalid quest day/);
});

test("runtime definition validation rejects empty and duplicate phase IDs", () => {
  assert.throws(() => new ExperienceDirector(practice([])), /at least one phase/);
  assert.throws(
    () => new ExperienceDirector(practice([phase("same"), phase("same")])),
    /Duplicate phase id/);
  assert.throws(
    () => new ExperienceDirector(practice([phase("   ")])),
    /phase id is required/);
});

test("generic practice snapshots restore and resume without Day metadata", () => {
  const definition = practice([phase("one"), phase("two")]);
  const first = new QuestRuntime(definition);
  first.start();
  first.completePhase("one");
  first.pause();

  const second = new QuestRuntime(definition);
  const restored = second.restore(first.snapshot());
  assert.equal(restored.runState, "PAUSED");
  assert.equal(second.resume().currentPhaseId, "two");
});

test("renderer coverage requires renderers for required and optional phases", () => {
  const definition = practice([
    phase("read", "READ"),
    phase("optional-focus", "FOCUS", false),
  ]);
  assert.throws(
    () => assertQuestRendererCoverage(definition, {}),
    /No QuestRenderer registered for phase type READ/);
  assert.throws(
    () => assertQuestRendererCoverage(definition, { READ: () => "rendered" }),
    /No QuestRenderer registered for phase type FOCUS/);
  assert.doesNotThrow(() => assertQuestRendererCoverage(definition, {
    READ: () => "read-rendered",
    FOCUS: () => "focus-rendered",
  }));
});

test("runtime definition validation rejects unsupported phase and source metadata", () => {
  const invalidType = phase("bad-type");
  invalidType.type = "NOT_A_PHASE";
  assert.throws(() => new ExperienceDirector(practice([invalidType])), /Unsupported quest phase type/);

  const invalidSource = phase("bad-source");
  invalidSource.source.kind = "NOT_A_SOURCE";
  assert.throws(() => new ExperienceDirector(practice([invalidSource])), /Unsupported quest phase source kind/);

  const invalidRequirement = phase("bad-requirement");
  invalidRequirement.required_for_completion = "yes";
  assert.throws(() => new ExperienceDirector(practice([invalidRequirement])), /completion requirement is invalid/);
});