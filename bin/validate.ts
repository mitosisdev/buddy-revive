#!/usr/bin/env bun
/**
 * bin/validate.ts — CLI for validating PAI SKILL.md files.
 *
 * Usage: bun bin/validate.ts <path/to/SKILL.md>
 *        bun bin/validate.ts --help
 *
 * Exit 0  → all checks pass
 * Exit 1  → validation failures or usage error
 */

import { readFileSync, existsSync } from "fs";
import { validateSkill, type SkillValidation } from "../src/skill-validator";

const USAGE = `Usage: bun bin/validate.ts <path/to/SKILL.md>

Validates a PAI SKILL.md file against required structure checks.

Checks performed:
  name          YAML frontmatter has a "name" field
  description   YAML frontmatter has a "description" field
  sessionStart  File contains a "Session Start" heading
  statusRecap   File contains a "Status Recap" heading
  exitSummary   File contains an "Exit Summary" heading
  tone          File contains a "Tone" heading
  install       File contains an "Installation" or "Install" heading

Options:
  --help        Print this help message and exit 0
`;

const CHECK_LABELS: Array<[keyof SkillValidation, string]> = [
  ["hasName", "name"],
  ["hasDescription", "description"],
  ["hasSessionStart", "sessionStart"],
  ["hasStatusRecap", "statusRecap"],
  ["hasExitSummary", "exitSummary"],
  ["hasToneSection", "tone"],
  ["hasInstallSection", "install"],
];

function main(): void {
  const args = process.argv.slice(2);

  if (args.includes("--help")) {
    process.stdout.write(USAGE);
    process.exit(0);
  }

  if (args.length === 0) {
    process.stderr.write("Error: No file path provided.\n\n");
    process.stderr.write(USAGE);
    process.exit(1);
  }

  const filePath = args[0];

  if (!existsSync(filePath)) {
    process.stderr.write(`Error: File not found: ${filePath}\n`);
    process.exit(1);
  }

  let content: string;
  try {
    content = readFileSync(filePath, "utf8");
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`Error reading file: ${message}\n`);
    process.exit(1);
  }

  const result = validateSkill(content);

  const passed: string[] = [];
  const failed: string[] = [];

  for (const [key, label] of CHECK_LABELS) {
    if (result[key]) {
      passed.push(label);
    } else {
      failed.push(label);
    }
  }

  if (failed.length === 0) {
    process.stdout.write(`PASS ${filePath}\n`);
    for (const label of passed) {
      process.stdout.write(`  ✓ ${label}\n`);
    }
    process.exit(0);
  } else {
    process.stdout.write(`FAIL ${filePath}\n`);
    for (const label of passed) {
      process.stdout.write(`  ✓ ${label}\n`);
    }
    for (const label of failed) {
      process.stdout.write(`  ✗ ${label}\n`);
    }
    process.exit(1);
  }
}

main();
