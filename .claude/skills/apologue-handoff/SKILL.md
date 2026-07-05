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
drop anything the next session can rediscover cheaply. Hard cap: 40 lines.

Persist it: write the handoff to `docs/handoffs/latest.md` (overwrite — git history is the
archive), and update `docs/handoffs/goal.md` if a goal is active. Confirm the write in your
reply (path + line count). This file is what `/apologue-boot`, `/apologue-orchestrate`, and
each `/loop` firing read to resume — see `docs/handoffs/README.md`.
