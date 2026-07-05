// Apologue deep review: multi-dimension review where every candidate finding is
// adversarially verified by a skeptic. Only findings that survive are reported.
//
// This encodes the find -> refute pattern: parallel review dimensions surface
// candidates, then one skeptic per finding tries to REFUTE it by reading the actual
// code. Confidence comes from surviving refutation, not from asserting the bug.
//
// SAFETY: read-only. Agents do not edit files and must not read secrets.
//
// NOTE: Claude Code workflow APIs evolve between versions. If this script fails to
// parse or run, ask Claude to regenerate it for your current version.

export const meta = {
  name: 'apologue-deepreview',
  description: 'Multi-dimension review where every candidate finding is adversarially verified by a skeptic; only confirmed findings are reported.',
  phases: [
    { title: 'Scan', detail: 'parallel read-only review across dimensions' },
    { title: 'Verify', detail: 'a skeptic tries to refute each candidate finding' },
    { title: 'Report', detail: 'merge confirmed findings into one ranked report' },
  ],
}

const DEFAULT_TARGET =
  'the current git diff (staged and unstaged); if the diff is empty, review the whole repository structure'

const DEFAULT_DIMENSIONS = [
  { title: 'correctness', focus: 'logic errors, broken edge cases, wrong behavior under real inputs' },
  { title: 'security-adjacent', focus: 'secret exposure, unsafe shell, injection, permission gaps' },
  { title: 'consistency', focus: 'divergence from repo conventions; docs/commands/README drift' },
  { title: 'tests', focus: 'missing or weakened checks; claims with no way to falsify them' },
]

// Defensive args handling (mirrors fix-until-green.js).
let target = DEFAULT_TARGET
let dimensions = DEFAULT_DIMENSIONS
let maxFindings = 8
if (typeof args === 'string' && args.trim()) {
  target = args.trim()
} else if (args && typeof args === 'object') {
  if (typeof args.target === 'string' && args.target.trim()) target = args.target.trim()
  if (Array.isArray(args.dimensions) && args.dimensions.length > 0) {
    const valid = args.dimensions.filter(
      (d) => d && typeof d.title === 'string' && typeof d.focus === 'string'
    )
    if (valid.length > 0) dimensions = valid
  }
  if (Number.isInteger(args.maxFindings) && args.maxFindings > 0) {
    maxFindings = Math.min(args.maxFindings, 12)
  }
}

const FINDINGS_SCHEMA = {
  type: 'object',
  required: ['findings'],
  properties: {
    findings: {
      type: 'array',
      maxItems: 6,
      items: {
        type: 'object',
        required: ['severity', 'location', 'claim', 'failureScenario'],
        properties: {
          severity: { type: 'string', enum: ['blocker', 'major', 'minor', 'nit'] },
          location: { type: 'string', description: 'file:line' },
          claim: { type: 'string', description: 'one-sentence defect statement' },
          failureScenario: {
            type: 'string',
            description: 'concrete inputs/state -> wrong outcome',
          },
        },
      },
    },
  },
}

const VERDICT_SCHEMA = {
  type: 'object',
  required: ['confirmed', 'reasoning'],
  properties: {
    confirmed: { type: 'boolean' },
    reasoning: { type: 'string' },
    revisedSeverity: { type: 'string', enum: ['blocker', 'major', 'minor', 'nit'] },
  },
}

const SEVERITY_ORDER = { blocker: 0, major: 1, minor: 2, nit: 3 }

phase('Scan')
log(`Deep review of: ${target}`)
const scans = await pipeline(dimensions, (d, _item, i) =>
  agent(
    `Read-only Apologue review of ${target} — dimension: ${d.title}. Focus: ${d.focus}. ` +
      'Do NOT edit files. Do NOT read secrets (.env, keys, credentials, tokens). Report at ' +
      'most 6 findings; every finding needs a concrete failure scenario (inputs or state -> ' +
      'wrong outcome). Return an empty findings array rather than padding.',
    { label: `scan:${d.title}`, phase: 'Scan', schema: FINDINGS_SCHEMA }
  )
)

// Flatten, tag with dimension, severity-sort, cap.
const candidates = []
scans.filter(Boolean).forEach((s, di) => {
  const dim = dimensions[di] ? dimensions[di].title : 'unknown'
  ;(s.findings || []).forEach((f) => candidates.push({ ...f, dimension: dim }))
})
candidates.sort(
  (a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9)
)
const dropped = candidates.length - maxFindings
if (dropped > 0) {
  log(`${candidates.length} candidates; verifying top ${maxFindings}, dropping ${dropped} lower-severity (no silent caps).`)
}
const toVerify = candidates.slice(0, maxFindings)

phase('Verify')
const verified = await pipeline(toVerify, (f, _item, i) =>
  agent(
    'You are a skeptic. Assume the following review finding is WRONG. Read the actual code ' +
      'at the cited location and try to REFUTE it: show the input or state where the code ' +
      'behaves correctly, or show that the claim misreads the code. Do NOT edit files; do ' +
      'NOT read secrets. Confirm the finding ONLY if your refutation attempt fails, and say ' +
      'exactly why it failed. Default to confirmed=false when uncertain.\n' +
      `Finding: ${JSON.stringify(f)}`,
    { label: `verify:${i + 1}`, phase: 'Verify', schema: VERDICT_SCHEMA }
  ).then((v) => ({ ...f, verdict: v }))
)

phase('Report')
const confirmed = verified
  .filter(Boolean)
  .filter((f) => f.verdict && f.verdict.confirmed)
  .map((f) => ({
    severity: f.verdict.revisedSeverity || f.severity,
    location: f.location,
    dimension: f.dimension,
    claim: f.claim,
    failureScenario: f.failureScenario,
    whySurvived: f.verdict.reasoning,
  }))
confirmed.sort((a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9))

const hasBlocking = confirmed.some((f) => f.severity === 'blocker' || f.severity === 'major')
const verdict = confirmed.length === 0
  ? 'approve — no findings survived adversarial verification'
  : hasBlocking
    ? 'request changes'
    : 'approve with nits'

log(`Confirmed ${confirmed.length} of ${toVerify.length} candidate finding(s).`)
return {
  target,
  dimensions: dimensions.map((d) => d.title),
  candidateCount: candidates.length,
  verifiedCount: toVerify.length,
  confirmedCount: confirmed.length,
  refutedCount: toVerify.length - confirmed.length,
  verdict,
  confirmed,
}
