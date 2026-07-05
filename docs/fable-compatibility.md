# Fable Compatibility

Apologue is **Fable-inspired, not a private Fable clone**. It recreates the Fable way of
working — goal-first execution, orchestrated specialists, verification loops, compact
handoffs — using public Claude Code primitives. It contains none of Anthropic's private or
internal Fable prompts, system prompts, or hidden environment, and must never claim to.

## Policy

- Canonical commands use `/apologue-*`.
- `/fable-*` aliases exist for compatibility with Fable muscle memory.
- Each alias simply runs the equivalent `/apologue-*` behavior with the same arguments.
- New capabilities are added to `/apologue-*` commands only; aliases stay thin.

## Mapping

| Fable-style | Canonical Apologue |
|---|---|
| `/fable-boot` | `/apologue-boot` |
| `/fable-goal` | `/apologue-goal` |
| `/fable-orchestrate` | `/apologue-orchestrate` |
| `/fable-research` | `/apologue-research` |
| `/fable-plan` | `/apologue-plan` |
| `/fable-implement` | `/apologue-implement` |
| `/fable-review` | `/apologue-review` |
| `/fable-verify` | `/apologue-verify` |
| `/fable-ship` | `/apologue-ship` |
| `/fable-loop` | `/apologue-loop` |

Aliases without an Apologue counterpart do not exist; `/apologue-team`, `/apologue-memory`,
`/apologue-promptpack`, and `/apologue-handoff` are Apologue-native and have no Fable alias.
