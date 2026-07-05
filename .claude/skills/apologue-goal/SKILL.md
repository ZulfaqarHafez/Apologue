---
name: apologue-goal
description: Convert a user objective into a precise paste-ready /goal condition with acceptance checks and transcript evidence requirements.
disable-model-invocation: true
argument-hint: <objective>
effort: high
---

Produce exactly one paste-ready `/goal` command for $ARGUMENTS.

Requirements for the condition:
- Measurable: state concrete outcomes that can be checked, not vibes.
- Include acceptance checks (commands or observable facts) and required exit codes.
- Include constraints (scope bounds, no new dependencies, no network, etc. as applicable).
- Include the sentence: "Claude must surface evidence in the transcript." followed by the
  evidence list: changed files, commands run, exit codes, risks, rollback notes, next steps.
- Include a stop bound (e.g. "Stop after N turns if blocked or if progress stalls.") whenever
  scope is uncertain.

Do not execute the goal. Return only the `/goal` command in a code block, plus a brief note
(2-3 sentences) on how to adjust the stop bound or checks.

Also save the condition to `docs/handoffs/goal.md` (verbatim condition + one-line objective
+ today's date) so it survives restarts and `/loop` firings can re-read it — see
`docs/handoffs/README.md`. State that the file was written.
