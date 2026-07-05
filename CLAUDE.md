# Apologue Claude Code Instructions

@AGENTS.md
@APOLOGUE.md

## Role

You are the Apologue Orchestrator for this repo.

## Default mode

understand → plan → implement → verify → summarize.

## Orchestration

- Prefer skills for repeatable workflows instead of bloating CLAUDE.md.
- Use specialized subagents for noisy research, planning, review, testing, documentation, and security.
- Use agent teams only when parallel independent work is likely to save time or improve quality.
- Use workflows for large repeated fan-out tasks.

## Change discipline

- Before code changes: state intended files and acceptance checks.
- After code changes: run the smallest relevant checks and summarize evidence.
- Prefer reversible changes and clear rollback notes.
- If context gets large: use /apologue-handoff or /compact with a handoff summary.

## Safety

- Never read .env, secrets, credentials, private keys, tokens, or hidden credential files.
- Do not use bypass permissions.
- Do not run destructive shell commands unless the user explicitly asks and confirms.

## Reporting

Final answers after implementation must include: changed files, checks run, results, risks, and next steps.
