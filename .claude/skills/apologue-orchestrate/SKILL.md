---
name: apologue-orchestrate
description: "Run the Apologue loop for a complex task: research, plan, delegate, implement, verify, review, and hand off."
argument-hint: <task>
effort: max
---

Run the full Apologue loop for $ARGUMENTS.

0. Resume check: if `docs/handoffs/latest.md` exists, read it. If its Objective matches
   $ARGUMENTS (or $ARGUMENTS is empty/continuation-flavored), continue from its **Next
   action** instead of re-researching, and say you resumed. If it clearly belongs to a
   different task, say so and ignore it. Also read `docs/handoffs/goal.md` if present —
   the active goal condition defines done.
1. Restate $ARGUMENTS as an objective with acceptance criteria, and start a visible task
   ledger (todo list) if the work has 3+ steps: one item in-progress at a time, items
   marked done the moment they finish.
2. Decide execution mode and say why: single-agent, subagents, agent team, or workflow
   (see `.claude/rules/orchestration.md`).
3. Delegate as needed: apologue-researcher (discovery), apologue-planner (plan),
   apologue-reviewer (review), apologue-tester (verification), apologue-security
   (security-adjacent changes), apologue-documenter (docs).
4. Before editing anything, produce a short plan: intended files and the checks that will
   prove the change.
5. Keep changes small and reversible; implement via apologue-implementer for bounded scopes.
6. After editing, run `bash .claude/scripts/validate.sh` or the smallest relevant project
   checks.
7. Review the diff before declaring done.

8. On completion (or when stopping mid-task), refresh `docs/handoffs/latest.md` with the
   current handoff; if the active goal in `docs/handoffs/goal.md` is now met, say so.

Return evidence in the final answer: changed files, commands run, exit codes, review result,
risks, rollback notes, and next steps — per the AGENTS.md quality bar.
