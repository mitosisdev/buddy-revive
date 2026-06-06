import { describe, it, expect } from "bun:test";
import { validateSkill } from "../src/skill-validator";
import { readFileSync } from "fs";
import { join } from "path";

const SKILL_PATH = join(import.meta.dir, "../.claude/skills/buddy/SKILL.md");

describe("validateSkill — actual SKILL.md", () => {
  it("passes all checks for the real SKILL.md", () => {
    const content = readFileSync(SKILL_PATH, "utf8");
    const result = validateSkill(content);
    expect(result.hasName).toBe(true);
    expect(result.hasDescription).toBe(true);
    expect(result.hasSessionStart).toBe(true);
    expect(result.hasStatusRecap).toBe(true);
    expect(result.hasExitSummary).toBe(true);
    expect(result.hasToneSection).toBe(true);
    expect(result.hasInstallSection).toBe(true);
  });
});

describe("validateSkill — edge cases", () => {
  it("returns hasName: false when frontmatter name is missing", () => {
    const content = `---
description: A skill without a name
---

# No Name

Some content here.
`;
    const result = validateSkill(content);
    expect(result.hasName).toBe(false);
  });

  it("returns hasDescription: false when frontmatter description is missing", () => {
    const content = `---
name: test-skill
---

# Test Skill
`;
    const result = validateSkill(content);
    expect(result.hasName).toBe(true);
    expect(result.hasDescription).toBe(false);
  });

  it("returns hasSessionStart: false when session start section is missing", () => {
    const content = `---
name: buddy
description: A companion
---

# Buddy

## Status Recap
Details here.

## Exit Summary
Details here.

## Tone
Friendly.

## Installation
Install here.
`;
    const result = validateSkill(content);
    expect(result.hasSessionStart).toBe(false);
    expect(result.hasStatusRecap).toBe(true);
    expect(result.hasExitSummary).toBe(true);
  });

  it("returns false for all sections when content is empty", () => {
    const result = validateSkill("");
    expect(result.hasName).toBe(false);
    expect(result.hasDescription).toBe(false);
    expect(result.hasSessionStart).toBe(false);
    expect(result.hasStatusRecap).toBe(false);
    expect(result.hasExitSummary).toBe(false);
    expect(result.hasToneSection).toBe(false);
    expect(result.hasInstallSection).toBe(false);
  });

  it("detects all sections in a minimal valid skill", () => {
    const content = `---
name: buddy
description: Session companion
---

## Session Start Behavior
Greet the user.

## Status Recap
Show git log.

## Exit Summary
Summarize the session.

## Tone
Friendly.

## Installation
Install instructions.
`;
    const result = validateSkill(content);
    expect(result.hasName).toBe(true);
    expect(result.hasDescription).toBe(true);
    expect(result.hasSessionStart).toBe(true);
    expect(result.hasStatusRecap).toBe(true);
    expect(result.hasExitSummary).toBe(true);
    expect(result.hasToneSection).toBe(true);
    expect(result.hasInstallSection).toBe(true);
  });
});
