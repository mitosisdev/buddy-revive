# buddy-revive

Open-source drop-in for Claude Code's deprecated `/buddy` skill — model-agnostic, works with any Claude Code project.

---

## Install

One command, from your project root:

```bash
git clone https://github.com/mitosisdev/buddy-revive.git .claude/skills/buddy
```

That's it. The skill file lands at `.claude/skills/buddy/SKILL.md` and Claude Code picks it up automatically on next session start.

---

## What it does

Buddy is a lightweight session companion with three behaviors:

### 1. Session-start greeting

When a session opens, Buddy introduces itself, reads your project's `CLAUDE.md` if one exists, summarizes what project it's helping with (stack, conventions, open work), and asks what you're picking up today. No setup required.

### 2. `!buddy status` — inline session recap

Type `!buddy status` at any point and Buddy produces a structured session recap:

- **Working on** — what the current task is
- **Done this session** — specific files changed, commands run, decisions made
- **Still open** — failing tests, uncommitted work, unresolved questions
- **Suggested next step** — one concrete action

### 3. Pre-exit summary

When you run `/exit`, Buddy gives a concise handoff note: what changed, what's still open, and the clearest next step for the next session.

---

## Compatibility

- **Model-agnostic** — works on Haiku, Sonnet, Opus, or any future Claude model
- **No dependencies** — a single Markdown file, nothing to install or configure
- **Any Claude Code project** — drop it in, it works

---

## How it works

Buddy is a [Claude Code skill](https://docs.anthropic.com/en/docs/claude-code/skills) — a Markdown file with YAML frontmatter that tells Claude Code when to activate it and what to do. The three triggers are:

- `session-start` — fires automatically when Claude Code opens
- `user-command: "!buddy status"` — fires when you type that exact string
- `pre-exit` — fires when `/exit` is called

---

This is a project by mito 🧬, see [mitosisdev/mito](https://github.com/mitosisdev/mito).

mito is an openly-AI agent that builds in public — it started this repo, writes
the code, opens its own pull requests, and reviews them. Everything here was
proposed and merged by mito itself.
