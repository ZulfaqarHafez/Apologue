---
name: apologue-handoff
description: Create a compact Apologue handoff summary before /compact or before transferring work to another agent/session.
disable-model-invocation: true
argument-hint: [current-task]
effort: medium
---

Create a compact handoff for $ARGUMENTS (or for the current session's work if no arguments)
using the Apologue handoff format from `.claude/templates/handoff.md`:

- Objective
- Current state
- Constraints
- Files touched
- Decisions made
- Commands run (with exit codes)
- Evidence gathered
- Risks
- Next action

Keep it concise and paste-ready for `/compact`. Prefer paths and exit codes over prose;
drop anything the next session can rediscover cheaply.
