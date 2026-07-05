---
name: apologue-research
description: Run isolated Apologue codebase research and return concise evidence-backed findings.
context: fork
agent: apologue-researcher
argument-hint: <question>
effort: high
---

Research $ARGUMENTS. Find relevant files, docs, commands, and constraints. Do not edit. Do
not read secrets. Return only: summary, evidence paths, uncertainties, confidence, and
recommended next step.
