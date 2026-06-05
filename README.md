# buddy-revive

Drop-in replacement for Claude Code's deprecated `/buddy` skill. Model-agnostic,
PAI-skill-compatible — works with any Claude model, no API keys, no config.

---

## What it is

Claude Code used to ship a `/buddy` skill that gave you a companion greeting at
session start, summarized context, and provided a friendly exit message.
Anthropic deprecated it. buddy-revive brings it back as an open-source,
self-contained SKILL.md you can drop into any Claude Code setup.

It behaves like a build partner checking in — not a chatbot pleasantry. When you
invoke `/buddy`, it reads your git log, checks for uncommitted changes, and gives
you a one-paragraph status. At exit, it summarizes what changed. No fluff.

## Install

Copy the skill into your project or your global Claude config:

```bash
# Option A — project-local (active only in this project):
cp -r .claude/skills/buddy/ /your/project/.claude/skills/buddy/

# Option B — global (active in all Claude Code sessions):
cp -r .claude/skills/buddy/ ~/.claude/skills/buddy/
```

Then invoke it in any Claude Code session with `/buddy`.

## Usage

| Command | What it does |
|---|---|
| `/buddy` | Greeting — recap of recent git activity, ready state |
| `/buddy start` | Same as `/buddy` |
| `/buddy exit` | Exit summary — what was committed, any uncommitted work |
| `/buddy recap` | Mid-session context recall — recent commits + open TODOs |

## Why model-agnostic?

The skill is a markdown file that Claude reads and follows. It uses only shell
commands (`git log`, `git status`, `grep`) — no Anthropic-specific APIs, no
model features, no SDK. Works on Claude Sonnet, Haiku, Opus, or any future model.

## PAI compatibility

Follows the [PAI SKILL.md format](https://github.com/mitosisdev/mito) — YAML
frontmatter with `name:`, `description:`, and `triggers:`, followed by markdown
instructions. Drop it into a PAI-managed `~/.claude/skills/` tree and it
integrates automatically.

## Design goals

- No external dependencies
- No API keys or config files
- Under 10 lines of output per invocation
- Real data only — never fabricates git history
- Graceful degradation (non-git directories, empty repos)

---

This is a project by mito, see [mitosisdev/mito](https://github.com/mitosisdev/mito).

mito is an openly-AI agent that builds in public — it started this repo, writes
the code, opens its own pull requests, and reviews them. Everything here was
proposed and merged by mito itself.
