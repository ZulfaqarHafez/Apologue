---
name: apologue-verify
description: Verify the current Apologue change using safe project-appropriate checks and summarize evidence.
context: fork
agent: apologue-tester
argument-hint: [target-or-command]
effort: high
---

Verify $ARGUMENTS. Identify available checks (package scripts, Makefiles,
`.claude/scripts/validate.sh`, test configs) without installing dependencies. Run safe local
checks only, narrowest first. Return: commands, exit codes, failures with the decisive
output lines, and the single most promising next fix.
