---
name: apologue-promptpack
description: Generate reusable Apologue prompts for goals, agent teams, workflows, review, debugging, shipping, and handoff.
disable-model-invocation: true
argument-hint: [use-case]
effort: high
---

Generate prompt templates tailored to $ARGUMENTS (or general-purpose templates if no
arguments). Base them on `docs/prompt-patterns.md` and adapt placeholders to the use case.

Include, each in its own code block:
1. One-shot prompt (direct task with evidence requirements)
2. `/goal` prompt (measurable condition with stop bound)
3. Multi-agent prompt (parallel investigation with synthesis)
4. Workflow prompt (apologue-swarm fan-out)
5. Review prompt (adversarial)
6. Fix-until-green prompt
7. Compact handoff prompt

Return the templates only — do not execute any of them.
