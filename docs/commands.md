# Apologue Commands

Canonical commands use the `/apologue-*` prefix. `/fable-*` aliases map one-to-one
(see [fable-compatibility.md](fable-compatibility.md)).

## Canonical commands

### `/apologue-boot`
Inspect the Apologue environment (skills, agents, rules, workflows, templates, validation)
and suggest the best first goal. User-invoked only.
Example: `/apologue-boot`

### `/apologue-goal <objective>`
Convert an objective into one paste-ready `/goal` command with acceptance checks and
transcript-evidence requirements. Does not execute the goal.
Example: `/apologue-goal create a TypeScript CLI for parsing JSON logs`

### `/apologue-orchestrate <task>`
Run the full Apologue loop: research, plan, delegate, implement, verify, review, hand off.
Picks the execution mode (single-agent, subagents, team, workflow) itself. Resumes from
`docs/handoffs/latest.md` when the objective matches.
Example: `/apologue-orchestrate fix flaky auth tests`

### `/apologue-loop <objective>`
Convert an objective into one paste-ready `/loop` command with a recommended cadence (fixed
interval for external polling; self-paced for goal-driven iteration) plus its paired `/goal`
condition. Does not start the loop.
Example: `/apologue-loop keep the test suite green while I refactor auth`

### `/apologue-team <design-question>`
Agent-team design debate: one advocate per competing approach plus a skeptic; peers must
answer each other; ends with a joint recommendation and deciding evidence. Falls back to
sequential subagents if teams are unavailable.
Example: `/apologue-team should sessions be stored in Redis or Postgres?`

### `/apologue-research <question>`
Isolated read-only research in a forked context via `apologue-researcher`. Returns summary,
evidence paths, uncertainties, confidence, next step.
Example: `/apologue-research how does routing work here?`

### `/apologue-plan <task>`
Implementation plan before edits via `apologue-planner`: objective, constraints, acceptance
criteria, files, steps, checks, risks, rollback.
Example: `/apologue-plan add user profiles`

### `/apologue-implement <approved-plan-or-task>`
Implement an approved scope via `apologue-implementer` with minimal reversible edits and the
smallest safe check.
Example: `/apologue-implement docs/plans/user-profiles.md`

### `/apologue-review [target]`
Read-only review via `apologue-reviewer`. Defaults to the current git diff. Returns ranked
findings with severity and file references.
Example: `/apologue-review current diff`

### `/apologue-verify [target-or-command]`
Verify via `apologue-tester`: find available checks (no installs), run safe ones, report
commands, exit codes, failures, next fix.
Example: `/apologue-verify current change`

### `/apologue-ship [change-summary]`
Ship-ready package: changed files, checks, results, risks, rollback, commit message draft,
PR description, next steps. Never commits or pushes on its own.
Example: `/apologue-ship`

### `/apologue-memory`
Extract durable lessons from the session and store them as one-fact-per-file memories in
`docs/memory/`, or propose rule/skill updates. Asks before editing CLAUDE.md/rules/skills.
Example: `/apologue-memory`

### `/apologue-promptpack [use-case]`
Generate reusable prompts: one-shot, /goal, multi-agent, workflow, review, fix-until-green,
compact handoff.
Example: `/apologue-promptpack debugging`

### `/apologue-handoff [current-task]`
Compact handoff in the AGENTS.md format, written to `docs/handoffs/latest.md` and paste-ready
for `/compact` or another session.
Example: `/apologue-handoff prepare compact summary`

## Workflows

Invoked as "Run the workflow `<name>` with args …" (or via `/workflows`):

- **`apologue-swarm`** — plan → parallel multi-modal sweep → completeness critic → synthesize.
- **`apologue-deepreview`** — review dimensions → adversarial skeptic verify → confirmed
  findings only. Args: `{"target": "diff", "maxFindings": 8}`.
- **`apologue-panel`** — independent approaches from distinct angles → parallel judges →
  synthesize from the winner. For wide design spaces.
- **`fix-until-green`** — check → smallest safe fix → repeat, bounded. Args:
  `{"checkCommand": "..."}`.

## Fable aliases

| Alias | Redirects to |
|---|---|
| `/fable-boot` | `/apologue-boot` |
| `/fable-goal` | `/apologue-goal` |
| `/fable-orchestrate` | `/apologue-orchestrate` |
| `/fable-research` | `/apologue-research` |
| `/fable-plan` | `/apologue-plan` |
| `/fable-implement` | `/apologue-implement` |
| `/fable-review` | `/apologue-review` |
| `/fable-verify` | `/apologue-verify` |
| `/fable-ship` | `/apologue-ship` |
| `/fable-loop` | `/apologue-loop` |
