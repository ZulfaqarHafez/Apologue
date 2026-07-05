---
name: apologue-memory
description: Extract durable Apologue lessons from the session and store them as one-fact-per-file memories, or propose rule/skill updates.
disable-model-invocation: true
effort: medium
---

Review the current session/task and extract only durable lessons — things that will still
matter next month, not session trivia.

For each lesson, choose the right home:
- **fact about the user, the project, feedback, or an external resource** → a memory file in
  `docs/memory/`, using the exact format in `docs/memory/README.md`: one fact per file,
  frontmatter (`name` kebab-slug, one-line `description`, `metadata.type`:
  user|feedback|project|reference), **Why:** and **How to apply:** for feedback/project,
  `[[name]]` links to related memories. Then add its one-line entry to
  `docs/memory/MEMORY.md`.
- **principle or hard limit** → `.claude/rules/`
- **repeatable procedure** → a skill in `.claude/skills/`
- **rare cross-cutting instruction** → CLAUDE.md (last resort; do not bloat it)

Before writing a memory, check for an existing file that already covers it — update that
file rather than duplicating; delete memories that turned out wrong. Never store what the
repo or git history already records.

Memory files in `docs/memory/` may be written directly. Ask before editing CLAUDE.md,
rules, or skills.
