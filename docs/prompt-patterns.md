# Apologue Prompt Patterns

Reusable templates. Replace `<...>` placeholders.

## Direct task

```text
<task>. Constraints: <constraints>. Before editing, state intended files and acceptance
checks. After editing, run the smallest relevant check and report changed files, commands,
exit codes, risks, and next steps.
```

## Goal-driven task

```text
/apologue-goal <objective>
/goal <paste the produced condition>
/apologue-orchestrate <objective>
```

## Multi-agent investigation

```text
/apologue-orchestrate Investigate <question> from 3 independent angles (architecture, data
flow, failure history). Use read-only subagents in parallel, then synthesize one report with
evidence paths, disagreements, and a recommended next step.
```

## Adversarial review

```text
/apologue-review Assume this diff is broken. For each hunk, try to construct a concrete
failure scenario (inputs/state → wrong output). Rank confirmed findings by severity; say
explicitly if nothing survives.
```

## Fix-until-green

```text
Run the workflow fix-until-green with args {"checkCommand": "<your check command>"}.
Bound: 3 iterations, no destructive commands, no package installs. Report each round's
command, exit code, and fix.
```

## Ship-ready summary

```text
/apologue-ship Summarize the current change for shipping: changed files, checks run with exit
codes, known risks, rollback steps, a commit message draft, and a PR description. Do not
commit or push.
```

## Context handoff before compacting

```text
/apologue-handoff <current task>
/compact Preserve the handoff above verbatim: objective, current state, files touched,
decisions, commands run, evidence, risks, next action.
```

## Workflow fan-out

```text
Run the workflow apologue-swarm with args "<complex question or task>". Fan out read-only
investigation angles in parallel and return one synthesized report with evidence paths.
```

## Deep adversarial review

```text
Run the workflow apologue-deepreview with args {"target": "diff", "maxFindings": 8}.
Review across dimensions, then have a skeptic try to refute each finding. Report only the
findings that survive verification, ranked by severity.
```

## Judge panel (wide design space)

```text
Run the workflow apologue-panel with args "<design question>". Generate independent
approaches from distinct angles (MVP-first, risk-first, user-first), score each with parallel
judges, then synthesize from the winner grafting the best ideas from the runners-up.
```

## Agent-team debate

```text
/apologue-team <decision with competing approaches>
```
Runs one advocate per approach plus a skeptic; peers must answer each other's strongest
points; ends with a joint recommendation, the deciding evidence, and what would flip it.
Falls back to sequential subagents if agent teams are unavailable in your build.
