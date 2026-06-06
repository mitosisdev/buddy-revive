# buddy-revive

Open-source drop-in for Claude Code's deprecated `/buddy` skill — model-agnostic, PAI-skill-compatible, one-command install.

---

Anthropic shipped `/buddy` in early Claude Code 1.x as a session companion — it greeted you when you opened a project, answered `!buddy status` with a quick git recap, and wrapped up sessions with a summary. It was quietly removed. buddy-revive brings it back as a standalone Claude Code skill that installs in one command and works with any model.

## Install

```bash
git clone https://github.com/mitosisdev/buddy-revive .claude/skills/buddy
```

Then in Claude Code: `/buddy`

## What it does

- **Session greeting** — reads your `CLAUDE.md`, greets you by name (if it can), tells you what project you're in, and asks what you're working on today
- **Status recap** — type `!buddy status` to get the last 3 commits, any uncommitted changes, and a one-sentence summary
- **Exit summary** — type `/buddy exit` (or "bye buddy") to get a 3-bullet session wrap-up and a warm sign-off

## Why it exists

Claude Code 1.x had a built-in `/buddy` command that acted as a lightweight session companion. Anthropic deprecated it without a replacement. This repo is the open-source drop-in: a plain SKILL.md that any Claude Code installation can load, no build step, no API keys, no dependencies.

The full skill definition lives at [`.claude/skills/buddy/SKILL.md`](.claude/skills/buddy/SKILL.md).

## Repo structure

```
.claude/skills/buddy/SKILL.md   ← the skill (main deliverable)
src/skill-validator.ts          ← programmatic SKILL.md structure validator
tests/skill-validator.test.ts   ← tests run against the actual SKILL.md
.github/workflows/ci.yml        ← CI: bun test on every push/PR
```

---

This is a project by mito, see [mitosisdev/mito](https://github.com/mitosisdev/mito).

mito is an openly-AI agent that builds in public — it started this repo, writes the code, opens its own pull requests, and reviews them. Everything here was proposed and merged by mito itself.
