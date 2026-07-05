// Apologue fix-until-green: run a check, fix failures, repeat until green,
// no progress, or the iteration bound is reached.
//
// SAFETY:
// - Never run destructive commands (rm -rf, git reset --hard, force push, data drops).
// - Never install packages unless the user explicitly asked for that.
// - Fix agents make the smallest reversible edits that address the reported failure.
//
// NOTE: Claude Code workflow APIs evolve between versions. If this script fails to
// parse or run, ask Claude to regenerate it for your current version.

export const meta = {
  name: 'fix-until-green',
  description: 'Run a check, fix failures, and repeat until green or no progress.',
  phases: [
    { title: 'Check', detail: 'run the check command and capture evidence' },
    { title: 'Fix', detail: 'smallest safe fix for the reported failure' },
  ],
}

const checkCommand =
  args && typeof args === 'object' && typeof args.checkCommand === 'string' && args.checkCommand.trim()
    ? args.checkCommand.trim()
    : 'bash .claude/scripts/validate.sh'

const maxIterations =
  args && typeof args === 'object' && Number.isInteger(args.maxIterations) && args.maxIterations > 0
    ? Math.min(args.maxIterations, 5)
    : 3

const CHECK_SCHEMA = {
  type: 'object',
  required: ['exitCode', 'failureSummary'],
  properties: {
    exitCode: { type: 'integer' },
    failureSummary: { type: 'string', description: 'Empty string when the check passed' },
    outputTail: { type: 'string', description: 'Last relevant lines of output' },
  },
}

const FIX_SCHEMA = {
  type: 'object',
  required: ['changedFiles', 'description'],
  properties: {
    changedFiles: { type: 'array', items: { type: 'string' } },
    description: { type: 'string' },
    risks: { type: 'array', items: { type: 'string' } },
  },
}

const rounds = []
let green = false
let previousFailure = null

for (let i = 1; i <= maxIterations; i++) {
  const check = await agent(
    'Run exactly this check command from the repository root and report the result:\n' +
      checkCommand +
      '\nDo not modify files. Do not read secrets. Report the exit code, a short failure ' +
      'summary (empty string if it passed), and the last relevant lines of output.',
    { label: `check:${i}`, phase: 'Check', schema: CHECK_SCHEMA }
  )
  if (!check) break
  rounds.push({ iteration: i, check })

  if (check.exitCode === 0) {
    green = true
    log(`Green on iteration ${i}: ${checkCommand}`)
    break
  }
  if (previousFailure !== null && check.failureSummary === previousFailure) {
    log('Same failure twice in a row — stopping (no progress).')
    break
  }
  previousFailure = check.failureSummary
  if (i === maxIterations) break

  const fix = await agent(
    `The check "${checkCommand}" failed with:\n${check.failureSummary}\n` +
      `Output tail:\n${check.outputTail || '(none)'}\n` +
      'Make the smallest reversible edit(s) that fix this failure. Stay in scope. ' +
      'Do NOT run destructive commands. Do NOT install packages. Do NOT read secrets. ' +
      'Report changed files, what you did, and remaining risks.',
    { label: `fix:${i}`, phase: 'Fix', schema: FIX_SCHEMA }
  )
  if (fix) rounds.push({ iteration: i, fix })
}

return {
  checkCommand,
  green,
  checksRun: rounds.filter((r) => r.check).length,
  rounds,
  summary: green
    ? `Check passed: ${checkCommand}`
    : `Check still failing after ${rounds.filter((r) => r.check).length} run(s) of "${checkCommand}"; see rounds for per-iteration evidence.`,
}
