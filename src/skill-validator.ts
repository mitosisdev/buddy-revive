export interface SkillValidation {
  hasName: boolean;
  hasDescription: boolean;
  hasSessionStart: boolean;
  hasStatusRecap: boolean;
  hasExitSummary: boolean;
  hasToneSection: boolean;
  hasInstallSection: boolean;
}

/**
 * Parse the YAML frontmatter block (between leading `---` delimiters).
 * Returns null if no valid frontmatter is found.
 */
function parseFrontmatter(content: string): Record<string, string> | null {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w[\w-]*):\s*(.+)$/);
    if (kv) fields[kv[1]] = kv[2].trim();
  }
  return fields;
}

/**
 * Check whether a markdown heading matching the pattern exists in content.
 * Matches `## Heading Text` (any level) case-insensitively, allowing extra words.
 */
function hasHeading(content: string, pattern: RegExp): boolean {
  return pattern.test(content);
}

export function validateSkill(content: string): SkillValidation {
  const frontmatter = parseFrontmatter(content);

  return {
    hasName: !!(frontmatter && frontmatter["name"]),
    hasDescription: !!(frontmatter && frontmatter["description"]),
    hasSessionStart: hasHeading(content, /^#{1,4}\s+Session Start/im),
    hasStatusRecap: hasHeading(content, /^#{1,4}\s+Status Recap/im),
    hasExitSummary: hasHeading(content, /^#{1,4}\s+Exit Summary/im),
    hasToneSection: hasHeading(content, /^#{1,4}\s+Tone/im),
    hasInstallSection: hasHeading(content, /^#{1,4}\s+(Installation|Install)/im),
  };
}
