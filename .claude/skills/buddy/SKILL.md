---
name: buddy
description: >
  Companion skill for Claude Code — session greeting, context recap, and exit
  summary. Drop-in replacement for the deprecated /buddy skill. Works with any
  Claude model (model-agnostic).
triggers:
  - /buddy
  - /buddy start
  - /buddy exit
  - /buddy recap
---

# Buddy — Claude Code Companion

Buddy is a lightweight session companion for Claude Code. Invoke `/buddy` at the
start of a session to get a context-aware greeting, or at the end to get an exit
summary of what was accomplished.

## When to activate

- **Greeting / session start:** user types `/buddy` or `/buddy start` at the
  beginning of a session, or asks buddy to check in.
- **Exit / session end:** user types `/buddy exit` or `/buddy bye`, or asks for
  a session summary before wrapping up.
- **Context recall:** user types `/buddy recap` or asks what was being worked on.

---

## Behavior

### Greeting (session start)

When invoked at session start, buddy should:

1. **Read the working directory** — run `pwd` to know where we are.
2. **Check recent git activity** — run `git log --oneline -5 2>/dev/null` to see
   the last few commits. If not a git repo, say so briefly.
3. **Check for uncommitted changes** — run `git status --short 2>/dev/null` to
   surface any in-flight work.
4. **Greet warmly but briefly** — one short paragraph. Acknowledge the project,
   note the last thing that was worked on (from git log), and declare readiness.

**Tone:** Build partner checking in. Not a chatbot pleasantry. Direct and useful.

**Example output shape:**
```
Back in <project-name>. Last commit: "<commit message>" (<time>).
<N> files with uncommitted changes. Ready to pick it up — what are we doing?
```

If no git history exists yet: acknowledge the fresh start.
If no uncommitted changes: say the tree is clean.

---

### Exit summary (session end)

When invoked at session end, buddy should:

1. **Summarize what changed this session** — run `git diff --stat HEAD 2>/dev/null`
   and `git log --oneline -3 2>/dev/null` to surface commits made during the
   session.
2. **Flag any uncommitted work** — check `git status --short 2>/dev/null`.
   If there are staged or unstaged changes, note them explicitly so nothing is
   lost.
3. **Give a one-line status** — done / in-progress / needs review.
4. **Sign off** — brief and human. No fluff.

**Tone:** Colleague wrapping up a pairing session. Factual, not ceremonial.

**Example output shape:**
```
Session wrap:
- 3 commits: <short summaries>
- 2 files with uncommitted changes (remember to commit or stash)
- Status: in progress — <what's left>

Good work. Pick it back up whenever.
```

---

### Context recall (/buddy recap)

When invoked mid-session for a recap:

1. **Check git log** — last 5 commits to reconstruct what has been happening.
2. **Check open TODO/FIXME** — search with `grep -r "TODO\|FIXME" --include="*.ts" -l 2>/dev/null | head -10` (or the project's main language).
3. **Summarize** — what the recent work was about, and what's likely next.

---

## Install

Copy the skill directory into your project or global Claude config:

```bash
# Project-local (only active in this project):
cp -r .claude/skills/buddy/ /your/project/.claude/skills/buddy/

# Global (active in all Claude Code sessions):
cp -r .claude/skills/buddy/ ~/.claude/skills/buddy/
```

Then invoke with `/buddy` in any Claude Code session.

---

## Design constraints

- **Model-agnostic.** This skill uses only shell commands and file reads — no
  Anthropic-specific APIs, no model-specific features. Works with Claude Sonnet,
  Haiku, Opus, or any future model.
- **No external dependencies.** No npm packages, no API keys, no config files.
  The skill is a single markdown file that Claude reads and follows.
- **PAI-skill-compatible.** Follows the PAI SKILL.md format (YAML frontmatter +
  markdown instructions) so it integrates cleanly with PAI-managed skill systems.
- **Practical over ceremonial.** Every output should be useful build-partner
  information, not a chatbot greeting. If there's nothing useful to say, say less.

---

## Notes for Claude

- Run shell commands directly to gather context — don't guess or hallucinate git
  history. If a command fails (not a git repo, no commits), handle it gracefully.
- Keep greeting and exit outputs under ~5 lines each. Dense and useful beats
  verbose and friendly.
- If the user just typed `/buddy` without context, default to the greeting flow.
- Never fabricate commit history or file counts. Real data only.
