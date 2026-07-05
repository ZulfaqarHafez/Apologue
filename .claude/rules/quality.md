# Quality Rules

- **Plan before editing.** State intended files and approach first.
- **Define acceptance criteria** before the first edit; they decide when work is done.
- **Run narrow checks** first — the smallest command that can falsify the change — before
  broader suites.
- **Review diffs** after every non-trivial change; fix blockers before shipping.
- **Summarize evidence:** changed files, commands, exit codes, decisive output lines. Never
  paste huge logs.
- **Include rollback notes** with every shipped change: how to revert, what to watch.
