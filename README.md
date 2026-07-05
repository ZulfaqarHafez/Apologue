# Apologue

Apologue is a Fable-inspired Claude Code orchestration workspace.

It recreates Fable-style workflows — goal-first execution, agent orchestration, slash-command
skills, parallel research/review, compact handoffs, verification loops, and small reversible
implementation steps — using **public Claude Code primitives only**: `CLAUDE.md`, `AGENTS.md`,
`.claude/settings.json`, `.claude/rules`, `.claude/agents`, `.claude/skills`, and
`.claude/workflows`. Apologue does not contain, clone, or recover Anthropic's private/internal
Fable prompt, system prompt, or hidden environment. It reproduces the *way of working*, not the
internals.

## Restart note

After bootstrap, **restart Claude Code** if this is the first time `.claude/skills` or
`.claude/agents` existed in this repo. Claude Code discovers skills and agents at session start,
so a restart is required before the `/apologue-*` and `/fable-*` commands appear.

## First commands

```text
/skills
/apologue-boot
/apologue-goal <my real project objective>
/goal <paste the condition produced by /apologue-goal>
/apologue-orchestrate <my real project objective>
```

## Apologue commands

| Command | Purpose |
|---|---|
| `/apologue-boot` | Inspect the Apologue environment and suggest the best first goal |
| `/apologue-goal` | Turn an objective into a paste-ready `/goal` condition |
| `/apologue-loop` | Turn an objective into a paste-ready `/loop` command + cadence |
| `/apologue-orchestrate` | Run the full Apologue loop for a complex task |
| `/apologue-team` | Agent-team design debate: advocates + skeptic → recommendation |
| `/apologue-research` | Isolated read-only codebase research |
| `/apologue-plan` | Implementation plan and acceptance criteria before edits |
| `/apologue-implement` | Implement an approved plan with minimal reversible edits |
| `/apologue-review` | Read-only review of the current diff or a target |
| `/apologue-verify` | Run the smallest safe checks and report evidence |
| `/apologue-ship` | Ship-ready summary, commit draft, PR description, rollback |
| `/apologue-memory` | Extract durable lessons into `docs/memory/`, rules, or skills |
| `/apologue-promptpack` | Generate reusable prompt templates |
| `/apologue-handoff` | Compact handoff summary before `/compact` or agent transfer |

## Fable-compatible aliases

For Fable muscle memory. Each alias redirects to its `/apologue-*` equivalent:

`/fable-boot` `/fable-goal` `/fable-loop` `/fable-orchestrate` `/fable-research` `/fable-plan`
`/fable-implement` `/fable-review` `/fable-verify` `/fable-ship`

See [docs/fable-compatibility.md](docs/fable-compatibility.md) for the full mapping.

## The Fable way

The behavioral doctrine Apologue runs — turn structure, communication contract, autonomy
rules, the delegation ladder, and the named quality patterns — is written down in
[docs/fable-playbook.md](docs/fable-playbook.md). Read it to understand *how* the commands
below are meant to be used, not just what they do. For running on Sonnet/Opus/Haiku, see
[docs/model-guidance.md](docs/model-guidance.md).

## When to use what

- **`/goal`** — for any task expected to span many turns. Set a measurable completion condition
  up front so Claude keeps driving until it is met or a stop bound is hit. Use `/apologue-goal`
  to draft the condition.
- **`/loop`** — to re-run a prompt or `/apologue-*` command on an interval (or self-paced);
  the heartbeat that keeps long work moving toward a `/goal`. Use `/apologue-loop` to draft
  the command and cadence. See
  [Using Apologue with other models](#using-apologue-with-other-models-linking-this-repo).
- **`/compact`** — when context grows heavy mid-task. Run `/apologue-handoff` first so the
  compaction preserves a durable handoff summary (written to `docs/handoffs/latest.md`).
- **`/usage`** — to check remaining budget before starting an orchestration-heavy task.
- **`/workflows`** — to watch running workflows: `apologue-swarm`, `apologue-deepreview`,
  `apologue-panel`, `fix-until-green`.
- **`/deep-research`** (if available) — for multi-source external research questions; keep
  codebase questions on `/apologue-research`.
- **Agent teams** — only when peers must communicate or challenge each other (design debates,
  adversarial review), via `/apologue-team`. Otherwise subagents are cheaper.
- **Worktrees** — when parallel agents edit files that may conflict; each gets an isolated copy.
- **Plan mode** — for research/planning phases where no edits should happen.
- **Code review** — `/apologue-review` after every non-trivial diff; use built-in review
  commands for PRs.
- **Security review** — the `apologue-security` agent (or a security review command) before
  shipping anything auth-, shell-, or data-exposure-adjacent.

## Resume protocol

Long `/goal` + `/loop` work survives restarts and `/compact` because handoff state persists
in [docs/handoffs/](docs/handoffs/) (committed — git history is the archive):

1. Before `/compact` or ending a session, run `/apologue-handoff` → it writes the current
   handoff to `docs/handoffs/latest.md` and the active goal to `docs/handoffs/goal.md`.
2. New session: `/apologue-boot` detects that state and offers to resume;
   `/apologue-orchestrate` reads `latest.md` and continues from its **Next action** when the
   objective matches (a mismatched handoff is named and ignored).
3. Each `/loop` firing re-reads both files, continues from the last Next action, and stops
   looping when the goal condition is met.

## Using Apologue with other models (linking this repo)

Apologue is model-agnostic by design. The whole framework is plain text that Claude Code
loads at session start — so it behaves the same whether the session runs Fable, Opus,
Sonnet, or Haiku. Smaller models gain the *most*: the skills, rules, and agent contracts
hand them a procedure they would otherwise have to invent. "Linking" this repo just means
getting its files in front of your session, then driving the long-running loop with
`/goal` and `/loop`.

### Step 1 — link the repo (pick one)

1. **Work inside this repo.** Clone it and start Claude Code here; your project code can
   live in subdirectories.
2. **Copy the kit into your project.** Copy `CLAUDE.md`, `AGENTS.md`, `APOLOGUE.md`, and
   the whole `.claude/` directory into the target repo, run
   `bash .claude/scripts/validate.sh`, and restart Claude Code.
3. **Install the commands user-wide.** Copy `.claude/skills/*` into `~/.claude/skills/`
   and `.claude/agents/*` into `~/.claude/agents/` to get `/apologue-*` in every project
   on your machine. Rules and `settings.json` permissions stay per-project — copy those
   separately where you want them enforced.

Whichever option you pick, **restart Claude Code** afterwards so the skills and agents are
discovered.

### Step 2 — drive it with `/goal`

`/goal` is Claude Code's native completion mechanism and works on any model. Point the
condition at the Apologue loop so the model follows this repo's protocol instead of
improvising:

```text
/goal Follow the Apologue loop in APOLOGUE.md for: <objective>. Complete when the change
is implemented, reviewed via /apologue-review, and verified via /apologue-verify, with
evidence surfaced in the transcript: changed files, commands run, exit codes, risks,
rollback notes, and next steps. Stop after 20 turns if blocked or if progress stalls.
```

Use `/apologue-goal <objective>` to have the model draft this condition for you.

### Step 3 — keep it running with `/loop`

`/loop` re-runs a prompt or slash command on an interval (or self-paced when you omit the
interval). It pairs with `/goal`: the goal defines *done*, the loop supplies the heartbeat
that keeps a session working toward it.

```text
/loop 15m /apologue-verify current change      # recurring verification while you work
/loop 30m /apologue-review current diff        # periodic review sweep
/loop /apologue-orchestrate <objective>        # self-paced iteration until you stop it
```

Typical pattern on another model: set the `/goal` first, then start a `/loop` that
re-invokes `/apologue-orchestrate` — each firing re-reads the goal condition and continues
from the last handoff. If your Claude Code build doesn't have `/loop`, rely on `/goal`
with a stop bound; both are harness features, not model features.

## Recommended long-running goal condition

```text
/goal The requested change is implemented, reviewed, verified by the project’s documented checks, and Claude has surfaced evidence in the transcript: changed files, commands run, exit codes, risks, rollback notes, and next steps. Stop after 20 turns if blocked or if progress stalls.
```

## MCP

`.mcp.example.json` is **only a template** and contains no active secrets. Copy entries you need
into `.mcp.json` (gitignored by your own policy) and supply credentials through environment
variables — never commit real tokens.

## Validation

```bash
bash .claude/scripts/validate.sh
```

Exits 0 when the Apologue environment is complete and well-formed.

Safety rails: `.claude/settings.json` deny rules block Read access to secret-like files, and
a PreToolUse hook (`.claude/scripts/guard-secrets.sh`) blocks shell commands that reference
secret paths (`.env`, `secrets/`, keys, certificates, credentials). See
`.claude/rules/security.md` for the enforcement layers.
