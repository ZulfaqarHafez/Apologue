---
name: apologue-review
description: Review the current diff or specified target for correctness, maintainability, security-adjacent issues, and missed tests.
context: fork
agent: apologue-reviewer
argument-hint: [target]
effort: high
---

Review $ARGUMENTS. If no target is supplied, review the current git diff (staged and
unstaged). Return ranked findings with severity, file references, rationale, and suggested
fixes — or an explicit "no blocking findings". Do not edit files unless explicitly asked.
Use `.claude/templates/review-report.md` as the output shape.
