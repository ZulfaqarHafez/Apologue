---
name: apologue-loop
description: Convert a user objective into a paste-ready /loop command with a recommended cadence, paired with its /goal condition.
disable-model-invocation: true
argument-hint: <objective>
effort: high
---

Produce **one paste-ready `/loop` command** for $ARGUMENTS, plus the paired `/goal` condition
that defines when the loop should stop.

## Cadence decision rule (state which you chose and why)

The prompt cache has a ~5-minute TTL. Pick an interval on one side of that line, never the
worst-of-both middle (~5 min pays the cache miss without amortizing it):

- **Fixed interval, cache-warm (`/loop 4m <command>` and shorter, floor ~1m)** — only when
  actively polling *external* state that changes fast and the harness can't notify you about:
  a CI run, a deploy, a remote queue. Match the interval to how fast that state actually
  moves.
- **Fixed interval, committed (`/loop 20m`–`/loop 30m <command>`)** — for idle ticks, slow
  processes, or a long fallback heartbeat. One cache miss buys a much longer wait; don't burn
  the cache 12×/hour for nothing.
- **Self-paced (`/loop <command>`, no interval)** — for goal-driven iteration where each
  firing does a full unit of work: `/loop /apologue-orchestrate <objective>` driving toward
  the paired `/goal`. Default to this for build/fix/refactor objectives.

Default when unsure: self-paced for goal-driven work; 20m fixed for passive watching. Never
go below 5m on a fixed interval without noting the token cost.

## The looped command must be resumable

Loop only a **model-invocable** skill — `/apologue-orchestrate`, `/apologue-verify`,
`/apologue-review` (never a `disable-model-invocation` skill). Bake resume + stop into the
looped prompt: "re-read `docs/handoffs/latest.md` and `docs/handoffs/goal.md` first; continue
from the Next action; stop looping when the goal condition is met."

## Output

1. A code block with the `/goal` line (draft per `.claude/templates/goal-condition.md`, or
   reuse `docs/handoffs/goal.md` if an active goal already matches).
2. A code block with the `/loop` line.
3. A 2–3 sentence note: how to stop the loop, how to change cadence, and to check `/usage`
   before starting (loops spend budget every firing). If this build lacks `/loop`, the loop
   line still works as a manual re-invocation recipe.

Save/update the paired condition to `docs/handoffs/goal.md`. Do not start the loop yourself —
return the commands only.
