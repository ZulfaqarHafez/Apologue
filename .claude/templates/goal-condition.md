# Goal Condition Template

```text
/goal <objective> is complete when: (1) <measurable outcome>, (2) <measurable outcome>,
(3) the following checks pass with exit code 0: <commands>. Constraints: <scope bounds,
no new dependencies, no network, as applicable>. Claude must surface evidence in the
transcript: changed files, commands run, exit codes, risks, rollback notes, and next
steps. Stop after <N> turns if blocked or if progress stalls.
```

Rules:
- Outcomes must be checkable, not aspirational.
- Always include the transcript-evidence sentence.
- Add a stop bound whenever scope is uncertain (default: 20 turns).
