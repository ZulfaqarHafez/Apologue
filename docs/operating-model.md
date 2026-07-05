# Apologue Operating Model

## The loop

1. **Intake** — restate the request as an objective; surface hidden constraints.
2. **Goal condition** — draft a measurable `/goal` with evidence requirements
   (`/apologue-goal`). Skip only for trivial one-shot tasks.
3. **Context scan** — cheap read-only survey: repo shape, docs, existing checks.
4. **Plan** — acceptance criteria, likely files, steps, checks, risks, rollback
   (`/apologue-plan`).
5. **Parallel research if useful** — fork `apologue-researcher` (or `apologue-swarm`) for
   noisy or multi-angle questions (`/apologue-research`).
6. **Implementation** — smallest reversible diff within the approved scope
   (`/apologue-implement`).
7. **Verification** — narrowest relevant checks; record commands and exit codes
   (`/apologue-verify`).
8. **Review** — read-only ranked findings; fix blockers (`/apologue-review`).
9. **Handoff** — compact evidence-rich summary before `/compact` or transfer
   (`/apologue-handoff`).
10. **Ship** — summary, commit draft, PR description, risks, rollback (`/apologue-ship`).

## Token-saving rules

- **Do not spawn agents for trivial tasks.** A single agent editing one file needs no fleet.
- **Keep CLAUDE.md thin.** Procedures go in skills; scoped guidance goes in rules.
- **Prefer forked research for noisy scans.** The main context receives conclusions, not
  file dumps.
- **Summarize evidence instead of pasting huge logs.** Paths, commands, exit codes, and the
  few decisive lines are enough.
- **Compact with a durable handoff before context pressure.** Run `/apologue-handoff`, then
  `/compact`.
- **Run narrow checks first.** One targeted test before the full suite; validation script
  before a full review.
