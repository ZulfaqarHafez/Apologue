// Apologue swarm: plan -> fan out read-only research/review agents -> synthesize.
//
// NOTE: Claude Code workflow APIs evolve between versions. If this script fails to
// parse or run in your Claude Code version, ask Claude:
//   "Regenerate .claude/workflows/apologue-swarm.js for the current workflow API."
//
// This workflow is intentionally read-only: agents investigate and report; they do
// not edit files and must not read secrets.

export const meta = {
  name: 'apologue-swarm',
  description: 'Plan, fan out Apologue research/review agents, and synthesize a result for a complex task.',
  phases: [
    { title: 'Plan', detail: 'decompose the task into independent angles' },
    { title: 'Investigate', detail: 'parallel read-only research/review' },
    { title: 'Synthesize', detail: 'merge findings into one report' },
  ],
}

const task =
  typeof args === 'string' && args.trim().length > 0
    ? args.trim()
    : 'Survey this repository: structure, purpose, risks, and recommended next steps.'

const ANGLES_SCHEMA = {
  type: 'object',
  required: ['angles'],
  properties: {
    angles: {
      type: 'array',
      minItems: 2,
      maxItems: 6,
      items: {
        type: 'object',
        required: ['title', 'question'],
        properties: {
          title: { type: 'string' },
          question: { type: 'string' },
        },
      },
    },
  },
}

const FINDING_SCHEMA = {
  type: 'object',
  required: ['summary', 'evidence', 'confidence'],
  properties: {
    summary: { type: 'string' },
    evidence: { type: 'array', items: { type: 'string' } },
    confidence: { type: 'string', enum: ['low', 'medium', 'high'] },
    risks: { type: 'array', items: { type: 'string' } },
  },
}

phase('Plan')
log(`Planning investigation angles for: ${task}`)
const plan = await agent(
  `You are the Apologue planner. Task: ${task}\n` +
    'Decompose this into 2-6 independent read-only investigation angles (research or ' +
    'review questions) that can run in parallel without edits. Keep each angle narrow ' +
    'and answerable from the repository alone.',
  { label: 'plan', phase: 'Plan', schema: ANGLES_SCHEMA }
)

// pipeline(): each angle investigates independently; no barrier needed between angles.
const findings = await pipeline(plan.angles, (angle, _item, i) =>
  agent(
    `Read-only Apologue investigation — angle ${i + 1}: ${angle.title}\n` +
      `Overall task: ${task}\n` +
      `Question: ${angle.question}\n` +
      'Do NOT edit files. Do NOT read secrets (.env, keys, credentials, tokens). ' +
      'Return a concise evidence-backed answer with file paths.',
    { label: `investigate:${i + 1}`, phase: 'Investigate', schema: FINDING_SCHEMA }
  )
)

phase('Synthesize')
const usable = findings.filter(Boolean)
if (usable.length < plan.angles.length) {
  log(`Note: ${plan.angles.length - usable.length} angle(s) returned no result.`)
}
const report = await agent(
  `Synthesize these Apologue investigation findings into one report for the task: ${task}\n` +
    `Findings JSON:\n${JSON.stringify(usable, null, 2)}\n` +
    'Return: summary, key evidence (file paths), disagreements or gaps between angles, ' +
    'risks, and recommended next steps.',
  { label: 'synthesize', phase: 'Synthesize' }
)

return {
  task,
  angles: plan.angles.map((a) => a.title),
  completedAngles: usable.length,
  report,
}
