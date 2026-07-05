// Apologue swarm: plan -> fan out read-only agents (multi-modal sweep) -> synthesize
// -> completeness critic -> bounded second round until dry -> final synthesis.
//
// The critic + loop-until-dry stages catch the tail a single fan-out misses: an angle
// nobody ran, a claim nobody verified, a file nobody read. Bounded to 2 rounds so it
// converges.
//
// NOTE: Claude Code workflow APIs evolve between versions. If this script fails to
// parse or run in your Claude Code version, ask Claude:
//   "Regenerate .claude/workflows/apologue-swarm.js for the current workflow API."
//
// This workflow is intentionally read-only: agents investigate and report; they do
// not edit files and must not read secrets.

export const meta = {
  name: 'apologue-swarm',
  description: 'Plan, fan out Apologue research/review agents, run a completeness critic, and synthesize a result for a complex task.',
  phases: [
    { title: 'Plan', detail: 'decompose the task into independent angles' },
    { title: 'Investigate', detail: 'parallel read-only research/review (multi-modal sweep)' },
    { title: 'Critic', detail: 'what is missing? bounded second round until dry' },
    { title: 'Synthesize', detail: 'merge all findings into one report' },
  ],
}

const task =
  typeof args === 'string' && args.trim().length > 0
    ? args.trim()
    : 'Survey this repository: structure, purpose, risks, and recommended next steps.'

const MAX_ROUNDS = 2

const ANGLES_SCHEMA = {
  type: 'object',
  required: ['angles'],
  properties: {
    angles: {
      type: 'array',
      minItems: 1,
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

// Critic returns fresh angles worth running, or an empty array when the sweep is dry.
const CRITIC_SCHEMA = {
  type: 'object',
  required: ['missing'],
  properties: {
    missing: {
      type: 'array',
      maxItems: 4,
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

function investigate(angles, roundLabel) {
  // pipeline(): each angle investigates independently; no barrier between angles.
  return pipeline(angles, (angle, _item, i) =>
    agent(
      `Read-only Apologue investigation — ${roundLabel} angle: ${angle.title}\n` +
        `Overall task: ${task}\n` +
        `Question: ${angle.question}\n` +
        'Do NOT edit files. Do NOT read secrets (.env, keys, credentials, tokens). ' +
        'Return a concise evidence-backed answer with file paths.',
      { label: `${roundLabel}:${i + 1}`, phase: 'Investigate', schema: FINDING_SCHEMA }
    ).then((f) => (f ? { angle: angle.title, ...f } : null))
  )
}

phase('Plan')
log(`Planning investigation angles for: ${task}`)
const plan = await agent(
  `You are the Apologue planner. Task: ${task}\n` +
    'Decompose this into 2-6 independent read-only investigation angles (research or ' +
    'review questions) that can run in parallel without edits. Prefer angles that search ' +
    'in different ways (by structure, by content, by history) so they do not overlap.',
  { label: 'plan', phase: 'Plan', schema: ANGLES_SCHEMA }
)

phase('Investigate')
const allFindings = (await investigate(plan.angles, 'round1')).filter(Boolean)
const anglesRun = plan.angles.map((a) => a.title)

phase('Critic')
let round = 1
while (round < MAX_ROUNDS) {
  const critic = await agent(
    `Completeness critic for the task: ${task}\n` +
      `Angles already investigated: ${JSON.stringify(anglesRun)}\n` +
      `Findings so far:\n${JSON.stringify(allFindings, null, 2)}\n` +
      'What is MISSING — an angle not run, a claim asserted but unverified, a file or ' +
      'subsystem nobody read? Return only genuinely new angles worth a fresh agent (max 4). ' +
      'Return an empty array if the sweep is dry. Read-only; no secrets.',
    { label: `critic:round${round}`, phase: 'Critic', schema: CRITIC_SCHEMA }
  )
  const fresh = ((critic && critic.missing) || []).filter(
    (m) => !anglesRun.includes(m.title)
  )
  if (fresh.length === 0) {
    log(`Critic round ${round}: sweep is dry.`)
    break
  }
  log(`Critic round ${round}: ${fresh.length} missing angle(s); running a follow-up round.`)
  const more = (await investigate(fresh, `round${round + 1}`)).filter(Boolean)
  more.forEach((f) => allFindings.push(f))
  fresh.forEach((m) => anglesRun.push(m.title))
  round += 1
}

phase('Synthesize')
const report = await agent(
  `Synthesize these Apologue investigation findings into one report for the task: ${task}\n` +
    `Findings JSON:\n${JSON.stringify(allFindings, null, 2)}\n` +
    'Return: summary, key evidence (file paths), disagreements or gaps between angles, ' +
    'risks, and recommended next steps.',
  { label: 'synthesize', phase: 'Synthesize' }
)

return {
  task,
  anglesInvestigated: anglesRun,
  findingsCount: allFindings.length,
  criticRounds: round,
  report,
}
