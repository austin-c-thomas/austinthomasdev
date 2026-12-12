export const projects = [
  {
    id: 'agent-engine',
    title: 'Agent Engine',
    navLabel: 'Agent Engine',
    problem:
      'Publisher support and account work was eating staff time. Chat, ticket triage, and in-house copilots needed one engine that could investigate real account data, answer carefully, and hand off when it should not guess.',
    built: [
      'I built an in-house agent platform behind three products: the publisher-facing support agent, a ticket triage agent, and copilots for support and account staff.',
      'It started as a 2023 production support chatbot, grew through knowledge-base and retrieval work, and in 2026 became a multi-phase agent pipeline with investigate-then-respond steps and a fact-check that blocks claims without a tool result.',
      'Agents get 260+ account reads and actions through short-lived scoped tokens. Writes need publisher confirmation. Runs use our own lightweight clients for three LLM providers with model tiers and automatic failover, plus durable per-publisher memory built from real resolved tickets.',
    ],
    outcomes: [
      '21,000+ staff hours saved across the AI systems (over $600K in labor value)',
      'under $1,200/month in AI running cost',
      '114,000+ support agent conversations',
      'About 3/4 of inbound support handled by AI since 2024',
      '19,000+ support hours saved',
      'CSAT 79% → 94% over the same period',
      'Helped cut cost per AI conversation about 60% after a spike',
    ],
    stack: [
      'Go',
      'Vue 3',
      'MySQL',
      'custom LLM clients',
      'vector / hybrid search',
      'MCP tool servers',
    ],
    aside:
      'A content audit service sits beside this work too: it watches product changes, drafts doc updates for the support agent to learn from, and is built and in use (live since mid-November 2026).',
  },
  {
    id: 'ai-triage-eval',
    title: 'AI Triage Evaluation System',
    navLabel: 'Triage Eval',
    problem:
      'We needed a straight answer to a hard question: is the AI ready to take the reins on support tickets for this topic, or should staff keep the wheel?',
    built: [
      'I built a custom evaluation framework tied to production outcomes. Ground truth is the reply staff actually sent on the same ticket, not a synthetic test set, so scoring does not create extra work for the team.',
      'The same grader runs on pre-launch replays and on live traffic, so test scores are meant to predict production. Each support topic gets a readiness score from 0 to 100. 70 is the launch bar.',
      'When the AI falls short because it lacked a tool a human had, that counts as a coverage gap, not an AI error. Gaps become a ranked build list. About 300 scrubbed real-ticket cases, per-topic go-live settings, and rollback to shadow mode if quality drops keep the system honest.',
    ],
    outcomes: [
      'First topic to go live: readiness score 40 → 73 out of 100 (70 to launch) in about a week',
    ],
    stack: [
      'Go',
      'offline ticket replay',
      'production graders',
      'per-topic launch controls',
    ],
  },
  {
    id: 'site-quality',
    title: 'Site Quality Pipeline',
    navLabel: 'Site Quality',
    problem:
      'Manual publisher site reviews were slow and uneven. Finding the pages that matter, scoring them consistently, and keeping evidence behind every call took too long to scale.',
    built: [
      'I built a pipeline that finds the pages worth judging, scores them against weighted requirements (trust, content, engagement, ad quality, fraud signals, policy history), and stores evidence and screenshots behind every score.',
      'Reviewers can override any score with a reason, and every change is recorded. After a successful beta, scope is expanding from a few site categories toward every site on the platform.',
    ],
    outcomes: [
      '3,000+ site quality reviews',
      '2,300+ hours saved',
      'Review time 45 minutes manual → about 5-minute sign-off',
      'Peak of 600 sites in a month',
    ],
    stack: [
      'Go',
      'Vue 3',
      'scoring + evidence store',
      'screenshot capture',
    ],
  },
]
