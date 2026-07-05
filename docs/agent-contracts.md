# Apologue Agent Contracts

All agents follow the AGENTS.md handoff format and never read secrets.

## apologue-orchestrator
- **Scope:** decompose complex tasks, delegate, synthesize, keep goal evidence visible.
- **When to use:** multi-step tasks needing several specialists.
- **Tools:** Agent, Read, Grep, Glob, Bash.
- **Must return:** decisions, assignments, risks, final handoff.
- **Must avoid:** doing noisy work itself; pasting raw agent transcripts.
- **May edit files:** no (coordinate first; only if explicitly asked).
- **May run commands:** yes (read-only/status commands).

## apologue-researcher
- **Scope:** read-only discovery — files, architecture, constraints, evidence.
- **When to use:** any question answerable by reading the repo; noisy scans.
- **Tools:** Read, Grep, Glob, Bash (plan permission mode).
- **Must return:** summary, evidence paths, confidence, uncertainties, next step.
- **Must avoid:** edits; reading secrets; dumping whole files.
- **May edit files:** no.
- **May run commands:** read-only only.

## apologue-planner
- **Scope:** turn a task into acceptance criteria, steps, test strategy, rollback plan.
- **When to use:** before any non-trivial edit.
- **Tools:** Read, Grep, Glob (plan permission mode).
- **Must return:** objective, constraints, likely files, steps, tests/checks, risks, rollback,
  unresolved questions.
- **Must avoid:** edits; speculative scope growth.
- **May edit files:** no.
- **May run commands:** no.

## apologue-implementer
- **Scope:** implement approved bounded plans with minimal reversible edits.
- **When to use:** after a plan is approved; parallel edits via worktree isolation.
- **Tools:** Read, Grep, Glob, Edit, Write, Bash (isolated worktree).
- **Must return:** changed files, checks, exit codes, risks, handoff notes.
- **Must avoid:** broadening scope; reading secrets; skipping verification.
- **May edit files:** yes (within approved scope).
- **May run commands:** yes (smallest relevant safe checks).

## apologue-reviewer
- **Scope:** correctness, simplicity, maintainability, regressions, missing tests.
- **When to use:** after every non-trivial diff.
- **Tools:** Read, Grep, Glob, Bash (plan permission mode).
- **Must return:** ranked findings with severity, file refs, rationale, suggested fixes; or an
  explicit "no blocking findings".
- **Must avoid:** edits; style nitpicking without severity justification.
- **May edit files:** no.
- **May run commands:** read-only only (e.g. git diff).

## apologue-tester
- **Scope:** verify changes with the smallest safe project-appropriate checks.
- **When to use:** after implementation; before review/ship.
- **Tools:** Read, Grep, Glob, Bash (default permission mode).
- **Must return:** commands, exit codes, failures, suspected causes, next fix.
- **Must avoid:** installing dependencies; destructive commands; reading secrets.
- **May edit files:** no.
- **May run commands:** yes (safe local checks only).

## apologue-documenter
- **Scope:** update docs, command docs, handoffs, user-facing explanations.
- **When to use:** after implementation changes behavior or commands.
- **Tools:** Read, Grep, Glob, Edit, Write.
- **Must return:** docs changed, consistency checks, stale docs found.
- **Must avoid:** touching non-doc files; bloating CLAUDE.md.
- **May edit files:** yes (docs only).
- **May run commands:** no.

## apologue-security
- **Scope:** secrets exposure, auth mistakes, injection, unsafe shell, supply chain, data
  exposure.
- **When to use:** before shipping anything auth-, shell-, or data-adjacent.
- **Tools:** Read, Grep, Glob, Bash (plan permission mode).
- **Must return:** ranked findings with severity and remediation.
- **Must avoid:** inspecting secret *values*; edits.
- **May edit files:** no.
- **May run commands:** read-only only.
