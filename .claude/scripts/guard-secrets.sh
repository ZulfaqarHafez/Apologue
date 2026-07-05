#!/usr/bin/env bash
# Apologue PreToolUse guard for Bash commands.
#
# Command-string deny patterns in settings.json are best-effort and bypassable
# (head/tail/base64/path variants), so this hook is the shell-side enforcement of
# .claude/rules/security.md: it blocks any Bash command whose payload references a
# secret-like path.
#
# Design: FAIL-OPEN. On empty/unreadable input this exits 0 (the Read-tool deny
# rules in settings.json remain the primary guard). Exit 2 blocks the tool call
# and explains why. False positives (e.g. grepping docs that mention ".env") can
# be resolved by rewording the command or, deliberately, by editing the PATTERN
# below.

input=$(cat 2>/dev/null || true)
[ -n "$input" ] || exit 0

PATTERN='\.env(rc)?\b|secrets/|id_rsa|private_key|\.pem\b|\.key\b|\.p12\b|\.pfx\b|credentials\.json'

if printf '%s' "$input" | grep -Eqi "$PATTERN"; then
  printf 'Blocked by Apologue guard-secrets hook: the command references a secret-like path (.env, secrets/, keys, certificates, credentials). Secrets are never inspected — see .claude/rules/security.md.\n' >&2
  exit 2
fi

exit 0
