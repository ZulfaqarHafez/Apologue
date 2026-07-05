#!/usr/bin/env bash
# Apologue validation: verifies the orchestration environment is complete and well-formed.
# Exit 0 = valid. Exit 1 = one or more FAIL lines printed above.
set -u

fail=0
err() { printf 'FAIL: %s\n' "$1"; fail=1; }
ok() { printf 'OK: %s\n' "$1"; }

# --- required directories ---------------------------------------------------
for d in docs .claude .claude/rules .claude/agents .claude/skills \
         .claude/workflows .claude/templates .claude/scripts; do
  [ -d "$d" ] || err "missing directory: $d"
done

# --- required files ----------------------------------------------------------
required_files="
README.md
CLAUDE.md
AGENTS.md
APOLOGUE.md
.gitignore
.mcp.example.json
.worktreeinclude
docs/architecture.md
docs/operating-model.md
docs/commands.md
docs/agent-contracts.md
docs/prompt-patterns.md
docs/fable-compatibility.md
docs/fable-playbook.md
docs/model-guidance.md
docs/handoffs/README.md
docs/memory/README.md
docs/memory/MEMORY.md
.claude/settings.json
.claude/rules/orchestration.md
.claude/rules/quality.md
.claude/rules/security.md
.claude/rules/token-economy.md
.claude/rules/reporting.md
.claude/workflows/apologue-swarm.js
.claude/workflows/apologue-deepreview.js
.claude/workflows/apologue-panel.js
.claude/workflows/fix-until-green.js
.claude/templates/task-brief.md
.claude/templates/agent-report.md
.claude/templates/review-report.md
.claude/templates/handoff.md
.claude/templates/goal-condition.md
.claude/templates/ship-summary.md
.claude/scripts/validate.sh
.claude/scripts/guard-secrets.sh
"
for f in $required_files; do
  [ -f "$f" ] || err "missing file: $f"
done
ok "required files and directories checked"

# --- settings.json must be valid JSON ----------------------------------------
# Note: on Windows, python3 may resolve to a Microsoft Store stub that cannot run,
# so each interpreter is smoke-tested before being trusted with the real check.
json_checker=""
if command -v python3 >/dev/null 2>&1 && python3 -c "print(1)" >/dev/null 2>&1; then
  json_checker="python3"
elif command -v python >/dev/null 2>&1 && python -c "print(1)" >/dev/null 2>&1; then
  json_checker="python"
elif command -v node >/dev/null 2>&1 && node -e "1" >/dev/null 2>&1; then
  json_checker="node"
fi

if [ -f .claude/settings.json ]; then
  case "$json_checker" in
    python3|python)
      if "$json_checker" -m json.tool .claude/settings.json >/dev/null 2>&1; then
        ok ".claude/settings.json is valid JSON ($json_checker)"
      else
        err ".claude/settings.json is not valid JSON"
      fi
      ;;
    node)
      if node -e "JSON.parse(require('fs').readFileSync('.claude/settings.json','utf8'))" >/dev/null 2>&1; then
        ok ".claude/settings.json is valid JSON (node)"
      else
        err ".claude/settings.json is not valid JSON"
      fi
      ;;
    *)
      printf 'WARN: no working python3/python/node found; skipped JSON parse of .claude/settings.json\n'
      ;;
  esac
fi

# --- every skill must start with YAML frontmatter -----------------------------
skill_count=0
for f in .claude/skills/*/SKILL.md; do
  [ -f "$f" ] || continue
  skill_count=$((skill_count + 1))
  first=$(head -n 1 "$f" | tr -d '\r')
  [ "$first" = "---" ] || err "skill does not start with YAML frontmatter: $f"
done
[ "$skill_count" -gt 0 ] || err "no skills found under .claude/skills/*/SKILL.md"
ok "$skill_count skill file(s) start with YAML frontmatter"

# --- every agent must have frontmatter with name: and description: ------------
agent_count=0
for f in .claude/agents/*.md; do
  [ -f "$f" ] || continue
  agent_count=$((agent_count + 1))
  first=$(head -n 1 "$f" | tr -d '\r')
  [ "$first" = "---" ] || err "agent does not start with YAML frontmatter: $f"
  grep -q '^name:' "$f" || err "agent frontmatter missing name: $f"
  grep -q '^description:' "$f" || err "agent frontmatter missing description: $f"
done
[ "$agent_count" -gt 0 ] || err "no agents found under .claude/agents/*.md"
ok "$agent_count agent file(s) have frontmatter with name: and description:"

# --- required agents -----------------------------------------------------------
for a in apologue-orchestrator apologue-researcher apologue-planner apologue-implementer \
         apologue-reviewer apologue-tester apologue-documenter apologue-security; do
  [ -f ".claude/agents/$a.md" ] || err "missing agent: .claude/agents/$a.md"
done

# --- canonical Apologue skills ---------------------------------------------------
for s in apologue-boot apologue-goal apologue-loop apologue-orchestrate apologue-team \
         apologue-research apologue-plan apologue-implement apologue-review apologue-verify \
         apologue-ship apologue-memory apologue-promptpack apologue-handoff; do
  [ -f ".claude/skills/$s/SKILL.md" ] || err "missing canonical skill: .claude/skills/$s/SKILL.md"
done
ok "canonical apologue-* skills present"

# --- Fable alias skills ----------------------------------------------------------
for s in fable-boot fable-goal fable-loop fable-orchestrate fable-research fable-plan \
         fable-implement fable-review fable-verify fable-ship; do
  [ -f ".claude/skills/$s/SKILL.md" ] || err "missing Fable alias skill: .claude/skills/$s/SKILL.md"
done
ok "fable-* alias skills present"

# --- resume state directory must stay untracked ----------------------------------
grep -q '^docs/handoffs/' .gitignore 2>/dev/null && \
  err "docs/handoffs/ must be committed (resume state), not gitignored"
# (handoffs are committed by design; latest.md/goal.md are created on first /apologue-handoff)

# --- command tables stay honest --------------------------------------------------
grep -q 'apologue-loop' docs/commands.md || err "docs/commands.md missing /apologue-loop"
grep -q 'apologue-team' docs/commands.md || err "docs/commands.md missing /apologue-team"
grep -q 'fable-loop' docs/fable-compatibility.md || err "docs/fable-compatibility.md missing /fable-loop"
ok "command docs reference loop/team/fable-loop"

# --- secret guard hook ---------------------------------------------------------
if grep -q 'guard-secrets.sh' .claude/settings.json 2>/dev/null; then
  if [ -f .claude/scripts/guard-secrets.sh ]; then
    if printf '{"tool_input":{"command":"cat .env"}}' | bash .claude/scripts/guard-secrets.sh >/dev/null 2>&1; then
      err "guard-secrets.sh failed to block a secret-reading command"
    else
      ok "guard-secrets.sh hook present and blocks secret-path commands"
    fi
  else
    err "settings.json references guard-secrets.sh but the script is missing"
  fi
fi

# --- workflows must export meta -----------------------------------------------
for w in .claude/workflows/apologue-swarm.js .claude/workflows/apologue-deepreview.js \
         .claude/workflows/apologue-panel.js .claude/workflows/fix-until-green.js; do
  if [ -f "$w" ]; then
    grep -q 'export const meta' "$w" || err "workflow missing 'export const meta': $w"
  fi
done
ok "workflow files export meta"

# --- result -----------------------------------------------------------------------
if [ "$fail" -ne 0 ]; then
  printf 'Apologue validation FAILED.\n'
  exit 1
fi
printf 'Apologue validation passed: files, settings JSON, skills, agents, and workflows all OK.\n'
