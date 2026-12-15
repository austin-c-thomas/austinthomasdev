export const aiSection = {
  title: 'AI',
  views: {
    product: {
      id: 'product',
      label: 'AI in the product',
      lead: [
        'Good AI engineering, to me, is obsessing over the gap: what the needle actually is, which parts need judgment, and how you know you moved it.',
      ],
      proofs: [
        {
          label: 'Need',
          text: 'Start with the problem. Decide if AI belongs at all, how much of it, and what shape fits (agent, workflow, something thinner).',
        },
        {
          label: 'Split',
          text: 'Prefer plain code for anything that can be decided programmatically. Use a model only where judgment is required, and an LLM only when a smaller decision model will not do.',
        },
        {
          label: 'Needle',
          text: 'Perfect resolution is not the only win. A clean handoff, solid research, or solving a slice of the volume can still move the real goal.',
        },
        {
          label: 'Measure',
          text: 'Treat evals like tests: known inputs, a defined bar for "passing," and the same grader before launch and in production.',
        },
      ],
      projectsLabel: 'See it in projects',
      projects: ['support-agent', 'triage-eval', 'site-quality', 'content-audit'],
    },
    workflow: {
      id: 'workflow',
      label: 'AI in my workflow',
      lead: [
        'The hard problem is not "can an agent write code?" It\'s how to run more work in parallel without spending all day reviewing imperfect diffs.',
      ],
      proofs: [
        {
          label: 'Harness',
          text: 'I built a personal agent harness around that tradeoff: more parallel work, less time burned in review.',
        },
        {
          label: 'Workflow',
          text: 'Written intent and small stages before a big pass, so agents are not freelancing architecture in the dark.',
        },
        {
          label: 'Context',
          text: 'Conventions, product facts, and past decisions stay loaded so the agent is not guessing how I work here.',
        },
        {
          label: 'Evolution',
          text: 'When review still hurts, I change the harness. Process is something I iterate on, not a prompt I rewrite once.',
        },
      ],
    },
  },
}
