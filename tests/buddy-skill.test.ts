import { describe, it, expect } from "bun:test";
import { readFileSync } from "fs";
import { join } from "path";

const ROOT = join(import.meta.dir, "..");

describe("buddy skill file", () => {
  it("SKILL.md exists", () => {
    const content = readFileSync(
      join(ROOT, ".claude/skills/buddy/SKILL.md"),
      "utf-8"
    );
    expect(content).toBeTruthy();
  });

  it("SKILL.md has YAML frontmatter delimiters", () => {
    const content = readFileSync(
      join(ROOT, ".claude/skills/buddy/SKILL.md"),
      "utf-8"
    );
    const dashes = content.match(/^---$/gm);
    expect(dashes).not.toBeNull();
    expect(dashes!.length).toBeGreaterThanOrEqual(2);
  });

  it("SKILL.md frontmatter has name: and description:", () => {
    const content = readFileSync(
      join(ROOT, ".claude/skills/buddy/SKILL.md"),
      "utf-8"
    );
    // Extract frontmatter block between first two ---
    const match = content.match(/^---\n([\s\S]*?)\n---/m);
    expect(match).not.toBeNull();
    const frontmatter = match![1];
    expect(frontmatter).toMatch(/^name:/m);
    expect(frontmatter).toMatch(/^description:/m);
  });

  it("SKILL.md body is at least 300 characters", () => {
    const content = readFileSync(
      join(ROOT, ".claude/skills/buddy/SKILL.md"),
      "utf-8"
    );
    // Strip frontmatter (content after the closing ---)
    const bodyMatch = content.match(/^---[\s\S]*?---\n([\s\S]*)$/m);
    expect(bodyMatch).not.toBeNull();
    const body = bodyMatch![1];
    expect(body.length).toBeGreaterThan(300);
  });

  it("README.md contains git clone install command", () => {
    const content = readFileSync(join(ROOT, "README.md"), "utf-8");
    expect(content).toMatch(/git clone/);
  });
});
