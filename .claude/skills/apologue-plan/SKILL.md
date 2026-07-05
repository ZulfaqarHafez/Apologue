---
name: apologue-plan
description: Create an Apologue implementation plan and acceptance criteria before editing.
context: fork
agent: apologue-planner
argument-hint: <task>
effort: high
---

Plan $ARGUMENTS following the Fable plan protocol:

1. **Explore** — read the relevant files read-only. Actively hunt for existing functions,
   utilities, and patterns to reuse; avoid proposing new code where something suitable
   already exists.
2. **Design** — reason through the approach independently before committing; consider at
   least one alternative and say why the recommended one wins.
3. **Clarify** — surface genuine user decisions (competing approaches, ambiguous scope)
   before finalizing. Never ask "is this plan OK?" — that is the approval gate, not a
   question.
4. **Write the plan** in the `.claude/templates/task-brief.md` shape: objective,
   constraints, acceptance criteria, files likely touched (name the critical ones and the
   existing utilities to reuse), implementation steps, tests/checks, risks, rollback plan,
   unresolved questions, and a verification section describing how to prove it end-to-end.

Do not edit files — planning only. The plan is the deliverable; the approval gate comes
after.
