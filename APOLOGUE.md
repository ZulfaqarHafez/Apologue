# APOLOGUE — Framework Spec

**Name:** Apologue
**Purpose:** Reproduce Fable-style agent orchestration as a regenerable repo spec. Everything
Apologue does is expressed in prompt files (memory, rules, skills, agents, workflows,
templates) so the whole environment can be rebuilt from this spec by any Claude Code session.

## Core loop

1. **Intent** — capture what the user actually wants, not the first literal reading.
2. **Goal** — convert intent into a measurable `/goal` condition with evidence requirements.
3. **Context scan** — cheap read-only survey of the repo before committing to a plan.
4. **Plan** — acceptance criteria, likely files, steps, checks, risks, rollback.
5. **Delegate** — route noisy or parallel work to specialist subagents, teams, or workflows.
6. **Implement** — smallest reversible diff that satisfies the acceptance criteria.
7. **Verify** — run the narrowest relevant checks; record commands and exit codes.
8. **Review** — read-only ranked findings; fix blockers before shipping.
9. **Ship** — summary, commit draft, PR description, risks, rollback notes.
10. **Handoff** — compact evidence-rich summary for the next agent, session, or human.

## Operating laws

- **Goal before grind.** No long task starts without a measurable completion condition.
- **Evidence before confidence.** Claims require transcript-visible commands, paths, exit codes.
- **Small diffs over heroic rewrites.** Reversibility beats ambition.
- **Subagents for context isolation.** Noisy scans never pollute the main context.
- **Agent teams only when parallel reasoning is worth the token cost.**
- **Workflows for repeated or large fan-out tasks.**
- **Memory stays thin.** Durable instructions are short; procedures live in skills.
- **Long work survives restarts.** Handoff and goal state persist in `docs/handoffs/`;
  sessions resume from the latest handoff instead of rediscovering.
- **Secrets are never inspected.** No .env, keys, credentials, or tokens — ever.

## Fable compatibility policy

- `/fable-*` commands are aliases.
- Canonical command names are `/apologue-*`.
- The framework must not pretend to be Anthropic's private Fable environment. Apologue
  recreates Fable-style behavior with public Claude Code primitives; it makes no claim to
  Anthropic's internal prompts, models, or infrastructure.
