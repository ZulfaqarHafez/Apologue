---
name: apologue-plan
description: Create an Apologue implementation plan and acceptance criteria before editing.
context: fork
agent: apologue-planner
argument-hint: <task>
effort: high
---

Plan $ARGUMENTS. Return: objective, constraints, acceptance criteria, files likely touched,
implementation steps, tests/checks, risks, rollback plan, and unresolved questions. Do not
edit files. Use `.claude/templates/task-brief.md` as the output shape.
