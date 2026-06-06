// tests/buddy.test.ts
import { test, expect, describe } from "bun:test";
import {
  createSession,
  addStep,
  formatPrompt,
  summarize,
  type BuddySession,
  type BuddyStep,
} from "../src/buddy";

describe("createSession", () => {
  test("returns a BuddySession with the given problem", () => {
    const session = createSession("My function is not returning the right value");
    expect(session.problem).toBe("My function is not returning the right value");
  });

  test("starts with an empty steps array", () => {
    const session = createSession("debug this");
    expect(session.steps).toEqual([]);
  });

  test("starts with an empty context array", () => {
    const session = createSession("debug this");
    expect(session.context).toEqual([]);
  });

  test("assigns a non-empty id", () => {
    const session = createSession("problem");
    expect(typeof session.id).toBe("string");
    expect(session.id.length).toBeGreaterThan(0);
  });

  test("assigns a createdAt ISO string", () => {
    const session = createSession("problem");
    expect(typeof session.createdAt).toBe("string");
    expect(() => new Date(session.createdAt)).not.toThrow();
    expect(new Date(session.createdAt).toISOString()).toBe(session.createdAt);
  });

  test("creates sessions with unique ids", () => {
    const a = createSession("problem");
    const b = createSession("problem");
    expect(a.id).not.toBe(b.id);
  });
});

describe("addStep", () => {
  test("returns a new session with the step appended", () => {
    const session = createSession("debug");
    const updated = addStep(session, "buddy", "Let me help you!");
    expect(updated.steps).toHaveLength(1);
    expect(updated.steps[0].role).toBe("buddy");
    expect(updated.steps[0].content).toBe("Let me help you!");
  });

  test("does not mutate the original session", () => {
    const session = createSession("debug");
    addStep(session, "buddy", "hello");
    expect(session.steps).toHaveLength(0);
  });

  test("preserves all prior steps", () => {
    const s0 = createSession("debug");
    const s1 = addStep(s0, "buddy", "First message");
    const s2 = addStep(s1, "user", "Second message");
    expect(s2.steps).toHaveLength(2);
    expect(s2.steps[0].content).toBe("First message");
    expect(s2.steps[1].content).toBe("Second message");
  });

  test("step has a timestamp ISO string", () => {
    const session = createSession("debug");
    const updated = addStep(session, "buddy", "hello");
    const ts = updated.steps[0].timestamp;
    expect(typeof ts).toBe("string");
    expect(new Date(ts).toISOString()).toBe(ts);
  });

  test("preserves session id and problem", () => {
    const session = createSession("my problem");
    const updated = addStep(session, "user", "my reply");
    expect(updated.id).toBe(session.id);
    expect(updated.problem).toBe(session.problem);
  });

  test("accepts both buddy and user roles", () => {
    const s0 = createSession("debug");
    const s1 = addStep(s0, "buddy", "I'm buddy");
    const s2 = addStep(s1, "user", "I'm user");
    expect(s1.steps[0].role).toBe("buddy");
    expect(s2.steps[1].role).toBe("user");
  });
});

describe("formatPrompt", () => {
  test("includes the problem in the output", () => {
    const session = createSession("Fix the off-by-one error in my loop");
    const prompt = formatPrompt(session);
    expect(prompt).toContain("Fix the off-by-one error in my loop");
  });

  test("includes buddy/user labels for each step", () => {
    const s0 = createSession("debug");
    const s1 = addStep(s0, "buddy", "What have you tried so far?");
    const s2 = addStep(s1, "user", "I checked the index");
    const prompt = formatPrompt(s2);
    expect(prompt).toContain("buddy");
    expect(prompt).toContain("user");
    expect(prompt).toContain("What have you tried so far?");
    expect(prompt).toContain("I checked the index");
  });

  test("returns a non-empty string for a fresh session", () => {
    const session = createSession("some problem");
    const prompt = formatPrompt(session);
    expect(typeof prompt).toBe("string");
    expect(prompt.length).toBeGreaterThan(0);
  });

  test("steps appear in order", () => {
    const s0 = createSession("debug");
    const s1 = addStep(s0, "buddy", "FIRST");
    const s2 = addStep(s1, "user", "SECOND");
    const prompt = formatPrompt(s2);
    expect(prompt.indexOf("FIRST")).toBeLessThan(prompt.indexOf("SECOND"));
  });
});

describe("summarize", () => {
  test("returns a non-empty string", () => {
    const session = createSession("my problem");
    expect(typeof summarize(session)).toBe("string");
    expect(summarize(session).length).toBeGreaterThan(0);
  });

  test("includes the problem in the summary", () => {
    const session = createSession("fix the broken loop");
    expect(summarize(session)).toContain("fix the broken loop");
  });

  test("mentions step count", () => {
    const s0 = createSession("debug");
    const s1 = addStep(s0, "buddy", "hi");
    const s2 = addStep(s1, "user", "hey");
    const summary = summarize(s2);
    expect(summary).toContain("2");
  });

  test("is a single line (no newlines)", () => {
    const session = createSession("problem");
    expect(summarize(session)).not.toContain("\n");
  });
});
