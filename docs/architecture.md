# Apologue Architecture

Apologue is a stack of thin layers. Each layer is plain text, so the whole environment can be
regenerated from prompts.

```
memory  →  rules  →  skills  →  agents  →  workflows  →  templates  →  integrations  →  validation
                          └────────── compatibility (fable-* aliases) ──────────┘
```

## Memory layer — `CLAUDE.md`, `AGENTS.md`, `APOLOGUE.md`

Durable, always-loaded instructions. `CLAUDE.md` stays thin and imports `AGENTS.md` (the
cross-agent contract) and `APOLOGUE.md` (the framework spec). If an instruction is a procedure,
it belongs in a skill, not here.

## Rule layer — `.claude/rules/`

Scoped guidance loaded alongside memory: `orchestration.md` (when to fan out),
`quality.md` (change discipline), `security.md` (hard limits), `token-economy.md` (cost rules).

## Skill layer — `.claude/skills/`

Slash commands. Each directory name is the command name; `SKILL.md` holds YAML frontmatter and
instructions. Canonical commands use the `/apologue-*` prefix. Skills marked
`disable-model-invocation: true` run only when the user invokes them.

## Agent layer — `.claude/agents/`

Specialist subagents (orchestrator, researcher, planner, implementer, reviewer, tester,
documenter, security) with bounded tools, permission modes, and turn limits. Skills that fork
context bind to these agents via `agent:` frontmatter.

## Workflow layer — `.claude/workflows/`

Deterministic multi-agent scripts: `apologue-swarm.js` (plan → parallel investigate →
synthesize) and `fix-until-green.js` (check → fix → repeat, bounded).

## Template layer — `.claude/templates/`

Shared output shapes that keep every agent's reports consistent with the AGENTS.md handoff
format: `task-brief.md`, `agent-report.md`, `review-report.md`, `handoff.md`,
`goal-condition.md`, and `ship-summary.md`. Skills reference these by path (e.g.
`/apologue-plan` uses `task-brief.md`, `/apologue-ship` uses `ship-summary.md`).

## Integration layer — `.mcp.example.json`

Template-only MCP server shapes (filesystem, github, playwright, docs). Disabled, no secrets.

## Validation layer — `.claude/scripts/`

`validate.sh` is the structural self-check: required files, valid settings JSON, skill/agent
frontmatter, workflow meta exports. Exit 0 means the environment is complete.
`guard-secrets.sh` is a PreToolUse hook wired in settings.json that blocks Bash commands
referencing secret-like paths (see `.claude/rules/security.md`, Enforcement layers).

## Compatibility layer — `/fable-*` aliases

Tiny alias skills that redirect Fable-style invocations to the canonical `/apologue-*`
commands. See [fable-compatibility.md](fable-compatibility.md).
