---
name: apologue-boot
description: Initialize or inspect the Apologue orchestration protocol for this repo and suggest the best first goal.
disable-model-invocation: true
effort: high
---

Boot the Apologue protocol.

1. Inspect the repo shape quickly (top-level files, docs, `.claude/` layout) — read-only.
2. Confirm the Apologue environment exists: CLAUDE.md, AGENTS.md, APOLOGUE.md, skills under
   `.claude/skills/`, agents under `.claude/agents/`, rules under `.claude/rules/`, workflows
   under `.claude/workflows/`, templates under `.claude/templates/`, and
   `.claude/scripts/validate.sh`. Run `bash .claude/scripts/validate.sh` if available and
   report its exit code.
3. Check for resume state: if `docs/handoffs/latest.md` or `docs/handoffs/goal.md` exist,
   summarize each in one line (Objective + Next action / active goal) and recommend
   `/apologue-orchestrate <objective>` to resume instead of drafting a fresh goal.
4. Summarize the available `/apologue-*` commands and `/fable-*` aliases in one short table.
5. Generate a recommended `/goal` condition for $ARGUMENTS — or for the current repo's most
   valuable next objective if no arguments were given. Follow
   `.claude/templates/goal-condition.md`: measurable outcomes, checks, transcript evidence
   requirements, and a stop bound.
6. Do not edit app code unless explicitly asked.

Return: environment status (present/missing pieces), command summary, and the recommended
paste-ready `/goal` command.
