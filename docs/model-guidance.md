# Running Apologue on Other Models

Apologue is procedure-as-text, so it runs on any model Claude Code supports. The stronger the
model, the fewer rails it needs; smaller models don't need *different* files, they need
*different settings* of the same levers. This is not Fable parity — it is how close public
primitives get, and what to expect to degrade. Pair this with [fable-playbook.md](fable-playbook.md)
(the doctrine) and the [README resume protocol](../README.md).

## The levers

| Lever | Where | On a smaller model |
|---|---|---|
| Skill `effort:` | frontmatter of each SKILL.md | Raise judgment-heavy skills (review, plan, orchestrate, team) toward `max`. |
| Agent `model:` | frontmatter of each agent (`inherit` today) | Pin `apologue-reviewer` and `apologue-planner` to a stronger model; leave `apologue-implementer` cheap. Highest-value asymmetry. |
| Verification density | how often you `/apologue-verify` | Verify (and review) every iteration on Haiku-class; a `/loop 10m /apologue-verify current change` while working. |
| Diff size | acceptance criteria per `/apologue-implement` | Halve the scope per call — smaller reversible steps. |
| Delegation | orchestrate vs solo | Prefer a small main model + forked specialists over one big context. |
| Stop bound | the `/goal` condition | 20 turns (Opus-class) → 12 (Sonnet-class) → 8 (Haiku-class). |

## Per-tier defaults

| | Opus / Fable-class | Sonnet-class | Haiku-class |
|---|---|---|---|
| Loop mode | self-paced OK | prefer fixed interval | fixed interval only |
| Team debates | full `/apologue-team` | small teams | avoid — use `apologue-deepreview` workflow (a deterministic script carries the structure a small model would drop) |
| Review effort | high | high/max | max, every iteration |
| Stop bound | 20 turns | 12 | 8 |
| Handoff frequency | at milestones | each session | each loop firing |

## What degrades first — and which Apologue piece compensates

- **Long-horizon goal retention** → the `docs/handoffs/` resume protocol + tighter loops
  keep the goal in front of the model every firing.
- **Adversarial rigor** → `apologue-deepreview`'s forced skeptic pass supplies the doubt a
  smaller model won't self-generate.
- **Scope discipline** → smaller acceptance criteria + `apologue-implementer`'s "report back
  instead of improvising" contract.
- **Schema adherence in workflows** → the tight `maxItems`/enum schemas force valid structure
  regardless of model.

## Paste-ready recipes

**Sonnet long-runner** (goal-driven, self-paced with a stop bound):
```text
/apologue-goal <objective>
/goal <paste the produced condition, stop bound 12>
/loop /apologue-orchestrate <objective>
```

**Haiku babysitter** (fixed cadence, verify every tick, tight bound):
```text
/apologue-goal <objective>   # set stop bound to 8
/goal <paste condition>
/loop 10m /apologue-verify current change
```

**Mixed-model** — pin the judgment-heavy agents while keeping implementation cheap: edit
`.claude/agents/apologue-reviewer.md` and `apologue-planner.md` frontmatter
`model: inherit` → a stronger model id; leave `apologue-implementer.md` on `inherit`.
