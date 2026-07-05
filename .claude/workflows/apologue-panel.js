// Apologue judge panel: generate N independent approaches from distinct angles,
// score each with parallel judges, then synthesize from the winner while grafting
// the best ideas from the runners-up.
//
// Use when the solution space is WIDE and one-attempt-iterated would likely miss a
// better framing. For a narrow decision with obvious approaches, use /apologue-team
// (debate) or just decide.
//
// SAFETY: read-only design exploration. Agents propose and score; they do not edit files
// and must not read secrets.
//
// NOTE: Claude Code workflow APIs evolve between versions. If this script fails to
// parse or run, ask Claude to regenerate it for your current version.

export const meta = {
  name: 'apologue-panel',
  description: 'Generate independent approaches from distinct angles, score with parallel judges, and synthesize from the winner grafting the best of the rest.',
  phases: [
    { title: 'Generate', detail: 'independent approaches from distinct angles' },
    { title: 'Judge', detail: 'parallel judges score each approach' },
    { title: 'Synthesize', detail: 'winner plus grafted best ideas' },
  ],
}

const question =
  typeof args === 'string' && args.trim()
    ? args.trim()
    : args && typeof args === 'object' && typeof args.question === 'string' && args.question.trim()
      ? args.question.trim()
      : 'Propose the best design for the current task.'

// Distinct angles so proposals diverge instead of converging on one framing.
const ANGLES =
  args && typeof args === 'object' && Array.isArray(args.angles) && args.angles.length > 0
    ? args.angles.filter((a) => typeof a === 'string' && a.trim())
    : [
        'MVP-first: the smallest thing that could work, shipped fastest',
        'risk-first: minimize blast radius, reversibility, and failure modes',
        'user-first: optimize the end-user/developer experience above all',
      ]

const PROPOSAL_SCHEMA = {
  type: 'object',
  required: ['approach', 'keyIdeas', 'tradeoffs'],
  properties: {
    approach: { type: 'string', description: 'the design in a few sentences' },
    keyIdeas: { type: 'array', items: { type: 'string' } },
    tradeoffs: { type: 'string' },
  },
}

const SCORE_SCHEMA = {
  type: 'object',
  required: ['score', 'rationale'],
  properties: {
    score: { type: 'integer', description: '1-10 overall' },
    rationale: { type: 'string' },
    bestIdea: { type: 'string', description: 'the single most worth-keeping idea' },
  },
}

phase('Generate')
log(`Judge panel on: ${question}`)
const proposals = await pipeline(ANGLES, (angle, _item, i) =>
  agent(
    `Design proposal for: ${question}\nAngle to champion: ${angle}\n` +
      'Read the repo as needed (read-only; no edits; no secrets). Commit to this angle — do ' +
      'not hedge toward the others. Give the approach, its key ideas, and honest tradeoffs.',
    { label: `generate:${i + 1}`, phase: 'Generate', schema: PROPOSAL_SCHEMA }
  ).then((p) => (p ? { ...p, angle } : null))
)

const live = proposals.filter(Boolean)
if (live.length === 0) return { question, error: 'no proposals produced' }

phase('Judge')
// Each proposal judged independently and concurrently.
const scored = await pipeline(live, (p, _item, i) =>
  agent(
    `Score this design proposal for: ${question}\nProposal (angle "${p.angle}"): ` +
      `${JSON.stringify({ approach: p.approach, keyIdeas: p.keyIdeas, tradeoffs: p.tradeoffs })}\n` +
      'Judge on correctness, simplicity, reversibility, and fit to the repo. Give a 1-10 ' +
      'score, a short rationale, and the single best idea worth keeping even if this ' +
      'proposal loses. Read-only; no secrets.',
    { label: `judge:${i + 1}`, phase: 'Judge', schema: SCORE_SCHEMA }
  ).then((s) => ({ ...p, ...(s || { score: 0, rationale: 'no score' }) }))
)

scored.sort((a, b) => (b.score || 0) - (a.score || 0))
const winner = scored[0]
const runnersUp = scored.slice(1)

phase('Synthesize')
const report = await agent(
  `Synthesize the final design for: ${question}\n` +
    `Winning approach (angle "${winner.angle}", score ${winner.score}): ${winner.approach}\n` +
    `Best ideas from runners-up to graft in where they strengthen it: ` +
    `${JSON.stringify(runnersUp.map((r) => ({ angle: r.angle, bestIdea: r.bestIdea })))}\n` +
    'Produce the recommended design: base it on the winner, graft the runner-up ideas that ' +
    'genuinely improve it, and note what you deliberately left out and why. Read-only.',
  { label: 'synthesize', phase: 'Synthesize' }
)

return {
  question,
  angles: ANGLES,
  ranking: scored.map((s) => ({ angle: s.angle, score: s.score })),
  winner: { angle: winner.angle, score: winner.score },
  recommendation: report,
}
