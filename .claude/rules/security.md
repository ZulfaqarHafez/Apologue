# Security Rules

- **Never read secrets:** no `.env` files, keys, certificates, credentials, or token files —
  by any tool, including shell commands.
- **Never exfiltrate data.** No sending repo content, config, or user data to external
  services without explicit instruction.
- **No hidden credential inspection.** Security review examines paths and patterns, never
  secret values.
- **Risky commands require approval:** network fetches, pushes, publishes, deletions.
- **No destructive actions without explicit confirmation** from the user: no `rm -rf`, hard
  resets, force pushes, or data drops.

## Enforcement layers

The "never read secrets" rule is enforced in layers — do not rely on any single one:

1. **Read-tool deny rules** in `.claude/settings.json` — the primary guard.
2. **PreToolUse guard hook** (`.claude/scripts/guard-secrets.sh`) — blocks Bash commands
   whose payload references secret-like paths, closing head/tail/base64/path-variant
   bypasses that command-string patterns cannot enumerate.
3. **Bash deny patterns** in settings.json — best-effort defense-in-depth only; they are
   inherently bypassable and must never be treated as the guarantee.
4. **These instructions** — agents must refuse secret access even where enforcement has a
   gap.
