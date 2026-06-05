// src/skill.test.ts — TDD tests for the buddy skill structure.
// These validate that SKILL.md exists with proper frontmatter and content.
import { test, expect, describe } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SKILL_PATH = join(import.meta.dir, "..", ".claude", "skills", "buddy", "SKILL.md");

function readSkill(): string {
  return readFileSync(SKILL_PATH, "utf8");
}

describe("buddy SKILL.md structure", () => {
  test("SKILL.md exists at .claude/skills/buddy/SKILL.md", () => {
    expect(existsSync(SKILL_PATH)).toBe(true);
  });

  test("SKILL.md has name: frontmatter", () => {
    const content = readSkill();
    expect(content).toMatch(/^name:/m);
  });

  test("SKILL.md has description: frontmatter", () => {
    const content = readSkill();
    expect(content).toMatch(/^description:/m);
  });

  test("SKILL.md contains 'session' keyword", () => {
    const content = readSkill();
    expect(content.toLowerCase()).toContain("session");
  });

  test("SKILL.md contains 'greeting' or 'exit' keyword", () => {
    const content = readSkill().toLowerCase();
    const hasGreeting = content.includes("greeting");
    const hasExit = content.includes("exit");
    expect(hasGreeting || hasExit).toBe(true);
  });

  test("SKILL.md has YAML frontmatter block (--- delimiters)", () => {
    const content = readSkill();
    expect(content.startsWith("---")).toBe(true);
    const secondDelim = content.indexOf("---", 3);
    expect(secondDelim).toBeGreaterThan(3);
  });

  test("SKILL.md mentions triggers or invocation", () => {
    const content = readSkill().toLowerCase();
    const hasTrigger = content.includes("trigger") || content.includes("invok") || content.includes("/buddy");
    expect(hasTrigger).toBe(true);
  });
});
