import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import { writeFileSync, mkdirSync, rmSync } from "fs";
import { join } from "path";
import { spawnSync } from "child_process";

const FIXTURE_DIR = join(import.meta.dir, "../.test-fixtures");
const VALID_SKILL = join(FIXTURE_DIR, "valid-SKILL.md");
const INVALID_SKILL = join(FIXTURE_DIR, "invalid-SKILL.md");
const MISSING_FILE = join(FIXTURE_DIR, "does-not-exist.md");
const CLI = join(import.meta.dir, "../bin/validate.ts");

const VALID_CONTENT = `---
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

const INVALID_CONTENT = `---
name: incomplete-skill
---

No required sections here.
`;

function runCLI(...args: string[]) {
  return spawnSync("bun", [CLI, ...args], {
    encoding: "utf8",
    env: { ...process.env },
  });
}

beforeAll(() => {
  mkdirSync(FIXTURE_DIR, { recursive: true });
  writeFileSync(VALID_SKILL, VALID_CONTENT, "utf8");
  writeFileSync(INVALID_SKILL, INVALID_CONTENT, "utf8");
});

afterAll(() => {
  rmSync(FIXTURE_DIR, { recursive: true, force: true });
});

describe("bin/validate.ts — no args", () => {
  it("exits non-zero when called with no arguments", () => {
    const result = runCLI();
    expect(result.status).not.toBe(0);
  });

  it("prints usage when called with no arguments", () => {
    const result = runCLI();
    const output = result.stdout + result.stderr;
    expect(output.toLowerCase()).toContain("usage");
  });
});

describe("bin/validate.ts — --help", () => {
  it("exits 0 with --help flag", () => {
    const result = runCLI("--help");
    expect(result.status).toBe(0);
  });

  it("prints usage with --help flag", () => {
    const result = runCLI("--help");
    expect(result.stdout.toLowerCase()).toContain("usage");
  });
});

describe("bin/validate.ts — valid skill file", () => {
  it("exits 0 for a valid SKILL.md", () => {
    const result = runCLI(VALID_SKILL);
    expect(result.status).toBe(0);
  });

  it("prints PASS for a valid SKILL.md", () => {
    const result = runCLI(VALID_SKILL);
    expect(result.stdout).toContain("PASS");
  });
});

describe("bin/validate.ts — missing file", () => {
  it("exits non-zero when file does not exist", () => {
    const result = runCLI(MISSING_FILE);
    expect(result.status).not.toBe(0);
  });

  it("prints an error when file does not exist", () => {
    const result = runCLI(MISSING_FILE);
    const output = result.stdout + result.stderr;
    expect(output.toLowerCase()).toMatch(/error|not found|no such/);
  });
});

describe("bin/validate.ts — invalid skill file", () => {
  it("exits non-zero for an invalid SKILL.md", () => {
    const result = runCLI(INVALID_SKILL);
    expect(result.status).not.toBe(0);
  });

  it("prints validation errors for an invalid SKILL.md", () => {
    const result = runCLI(INVALID_SKILL);
    expect(result.stdout).toContain("FAIL");
  });

  it("lists which checks failed", () => {
    const result = runCLI(INVALID_SKILL);
    // invalid-SKILL.md has no description, no required sections
    expect(result.stdout).toMatch(
      /description|sessionStart|statusRecap|exitSummary|tone|install/i
    );
  });
});
