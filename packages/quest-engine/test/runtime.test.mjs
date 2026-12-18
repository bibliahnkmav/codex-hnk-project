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

test("local completion is blocked while required phases remain incomplete", () => {
  const runtime = new QuestRuntime(practice([
    phase("required"),
    phase("optional", "FOCUS", false),
  ]));
  runtime.start();
  runtime.completePhase("required");
  assert.equal(runtime.snapshot().runState, "ACTIVE");
  runtime.completePhase("optional");
  assert.equal(runtime.snapshot().runState, "EVIDENCE_PENDING");
  assert.equal(runtime.confirmLocalCompletion().runState, "COMPLETE");
});

test("local completion cannot bypass a generic completion phase", () => {
  const runtime = new QuestRuntime(practice([
    phase("read"),
    phase("server-completion", "COMPLETION"),
  ]));
  runtime.start();
  runtime.completePhase("read");
  assert.throws(() => runtime.confirmLocalCompletion(), /active phase|completion_phase/);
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
    /Duplicate phase id/,
  );
  assert.throws(
    () => new ExperienceDirector(practice([phase("   ")])),
    /phase id is required/,
  );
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

test("required renderer coverage blocks executable publication; optional renderer may be absent", () => {
  const definition = practice([
    phase("read", "READ"),
    phase("optional-focus", "FOCUS", false),
  ]);
  assert.throws(
    () => assertQuestRendererCoverage(definition, {}),
    /No QuestRenderer registered for phase type READ/,
  );
  assert.doesNotThrow(() => assertQuestRendererCoverage(definition, {
    READ: () => "rendered",
  }));
});
