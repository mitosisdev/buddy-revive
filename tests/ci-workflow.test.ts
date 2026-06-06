import { describe, it, expect } from "bun:test";
import { existsSync, readFileSync } from "fs";
import { join } from "path";

const WORKFLOW_PATH = join(import.meta.dir, "../.github/workflows/ci.yml");

describe("CI workflow contract", () => {
  it("ci.yml exists", () => {
    expect(existsSync(WORKFLOW_PATH)).toBe(true);
  });

  it('ci.yml contains "bun test"', () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toContain("bun test");
  });

  it("ci.yml has push trigger", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toContain("push");
  });

  it("ci.yml has pull_request trigger", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toContain("pull_request");
  });
});
