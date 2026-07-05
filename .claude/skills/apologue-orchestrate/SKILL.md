---
name: apologue-orchestrate
description: "Run the Apologue loop for a complex task: research, plan, delegate, implement, verify, review, and hand off."
argument-hint: <task>
effort: max
---

Run the full Apologue loop for $ARGUMENTS.

1. Restate $ARGUMENTS as an objective with acceptance criteria.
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

Return evidence in the final answer: changed files, commands run, exit codes, review result,
risks, rollback notes, and next steps — per the AGENTS.md quality bar.
