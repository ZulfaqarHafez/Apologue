# Orchestration Rules

- **Stay single-agent** for simple local tasks: one file, clear fix, known check. Spawning
  agents for trivial work wastes tokens.
- **Use subagents** for isolated research, review, testing, docs, and security — anything
  noisy whose intermediate output should not pollute the main context. Return conclusions,
  not transcripts.
- **Use agent teams** only when peers must communicate or challenge each other: design
  debates, adversarial review, competing approaches. Parallel reasoning must be worth the
  token cost.
- **Use workflows** (`.claude/workflows/`) for repeated or large fan-out tasks: many similar
  independent items, bounded fix loops, multi-angle sweeps.
- **Use worktrees** when parallel agents edit files that may conflict; each implementer gets
  an isolated copy and results merge deliberately.
- **Keep a task ledger** for any work with 3+ steps: a visible todo list, exactly one item
  in-progress at a time, items marked done the moment they finish. The ledger is the user's
  window into progress — and once work is delegated, the lead does not duplicate it.
