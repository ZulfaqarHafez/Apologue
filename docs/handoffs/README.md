# Handoff State — Resume Protocol

This directory is Apologue's persistent state: it is how `/goal` + `/loop` work survives
session restarts and `/compact`. It is committed on purpose — git history is the archive.

## Files

- **`latest.md`** — the most recent handoff, always overwritten (never accumulate files;
  history lives in git). Written by `/apologue-handoff` and refreshed by
  `/apologue-orchestrate` on completion. Hard cap: **40 lines** — paths and exit codes,
  not prose. Shape: `.claude/templates/handoff.md`.
- **`goal.md`** — the active `/goal` condition verbatim, plus a one-line objective and the
  date it was set. Written by `/apologue-goal` and `/apologue-loop`; marked **DONE** by
  `/apologue-ship` when the shipped change completes it (a stale goal must never hijack the
  next session).

## The protocol

1. Before `/compact` or ending a session: `/apologue-handoff` → writes `latest.md`.
2. New session: `/apologue-boot` detects state here and recommends resuming;
   `/apologue-orchestrate` reads `latest.md` and continues from its **Next action** —
   but only if the objective matches; a mismatched handoff is named and ignored.
3. Each `/loop` firing re-reads `latest.md` + `goal.md` first, continues from the last
   Next action, and stops looping when the goal condition is met.

To make a milestone handoff permanent, copy it to a named file (e.g.
`2026-07-05-auth-refactor.md`) by hand; `latest.md` keeps rolling.
