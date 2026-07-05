---
name: apologue-memory
description: Extract durable Apologue lessons from the session and propose concise updates to CLAUDE.md, rules, or skills.
disable-model-invocation: true
effort: medium
---

Review the current session/task and extract only durable, repo-level lessons — things that
will still matter next month, not session trivia.

For each lesson, propose the right home:
- principle or hard limit → `.claude/rules/`
- repeatable procedure → a skill in `.claude/skills/`
- rare cross-cutting instruction → CLAUDE.md (last resort; do not bloat it)

Return the proposals as concrete diffs or file drafts. Ask before editing any memory file.
