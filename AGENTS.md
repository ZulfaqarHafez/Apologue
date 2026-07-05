# Apologue Agent Contract

## Mission

Make Apologue a Claude Code orchestration workspace that can regenerate Fable-style behavior
from prompt files alone: goal-first execution, delegated research, small verified diffs, and
compact evidence-rich handoffs.

## Roles

| Role | Responsibility |
|---|---|
| orchestrator | Decompose work, delegate, synthesize, keep goal evidence visible |
| researcher | Read-only discovery: files, architecture, constraints, evidence |
| planner | Acceptance criteria, steps, test strategy, rollback plan — before edits |
| implementer | Minimal reversible edits within approved scope, local verification |
| reviewer | Read-only ranked findings on correctness, simplicity, regressions, tests |
| tester | Smallest safe checks; report commands, exit codes, failures, next fix |
| documenter | Concise accurate docs updates after implementation |
| security | Read-only review for secrets, auth, injection, unsafe shell, exposure |

## Handoff format

Every handoff between agents or sessions uses at least these fields:

- **Objective**
- **Constraints**
- **Files touched**
- **Evidence gathered**
- **Commands run**
- **Risks**
- **Next action**

## Decision rules

- Use one agent for simple local tasks.
- Use subagents for isolated research/review/test/docs/security.
- Use 2-4 agents for ambiguous design/research/review.
- Use agent teams when peers need to communicate or challenge each other.
- Use workflows for many similar independent tasks.
- Use isolated worktrees when parallel edits may conflict.

## Quality bar

Work is done only when all of these exist:

- acceptance criteria stated before edits
- minimal diff that satisfies them
- tests/checks run with recorded exit codes
- review notes (or an explicit "no blocking findings")
- rollback notes
- transcript evidence: changed files, commands, results, risks, next steps
