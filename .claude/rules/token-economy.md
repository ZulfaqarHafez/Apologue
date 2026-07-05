# Token Economy Rules

- **Keep durable instructions short.** CLAUDE.md and rules carry principles, not procedures.
- **Use skills for procedures.** Repeatable workflows live in `.claude/skills/`, loaded only
  when invoked.
- **Use subagents for noisy context.** Scans, log reading, and broad searches happen in
  forked contexts that return conclusions only.
- **Use workflows only when scale justifies cost.** A fan-out of one is a regular task.
- **Compact with handoff summaries.** Before `/compact`, produce an `/apologue-handoff` so
  no evidence is lost.
