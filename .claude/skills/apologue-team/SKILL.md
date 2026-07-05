---
name: apologue-team
description: Run an Apologue agent-team design debate — competing advocates plus a skeptic argue to a joint recommendation.
disable-model-invocation: true
argument-hint: <design-question-or-decision>
effort: max
---

Run a design debate for $ARGUMENTS. This is a deliberately token-expensive act — use it only
when the decision has genuinely competing approaches worth the parallel reasoning (see
`.claude/rules/orchestration.md`).

1. **Frame the decision.** Restate $ARGUMENTS as a choice with 2–3 genuinely competing
   approaches. If only one credible approach exists, say so and stop — do not burn a team on
   a non-debate.
2. **Form the team.** One advocate per approach + one skeptic. Each advocate's brief: their
   approach, its strongest case, supporting evidence from the repo, and its honest cost/risks.
   The skeptic's brief: attack the weakest load-bearing claim of every approach.
3. **Force interaction.** Each advocate must respond at least once to the strongest point
   raised against their approach; the skeptic must challenge every advocate. No advocate may
   concede without addressing the counterargument.
4. **Converge.** End with: the joint recommendation, the deciding evidence (file paths where
   applicable), any unresolved dissent quoted verbatim, and "what new evidence would flip
   this decision."

**Fallback:** if agent teams are unavailable in this build (the
`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` flag is set in settings.json but the feature may be
absent), degrade explicitly: run the advocates as sequential `apologue-researcher` subagents,
feeding each the prior advocate's strongest points to rebut, then synthesize. Say the fallback
was used.

Read-only: the team debates and recommends; it does not edit files. Check `/usage` first for
large debates.
