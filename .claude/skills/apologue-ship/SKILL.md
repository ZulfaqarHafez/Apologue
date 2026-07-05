---
name: apologue-ship
description: Prepare an Apologue ship-ready summary, commit message draft, PR description, risks, rollback, and next steps.
disable-model-invocation: true
argument-hint: [change-summary]
effort: medium
---

Prepare a ship summary for $ARGUMENTS (or for the current working tree changes if no
arguments). Use `.claude/templates/ship-summary.md`.

Include: changed files, checks run with results, known risks, rollback steps, a commit
message draft, a PR description draft, and next steps.

If `docs/handoffs/goal.md` exists and this ship completes it, mark it **DONE** (prepend a
`DONE <date>:` line) so a stale goal cannot hijack the next session; mention this in the
summary.

Do not commit or push unless explicitly requested by the user.
