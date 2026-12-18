export const aiSection = {
  title: 'AI',
  views: {
    product: {
      id: 'product',
      index: '01 / 02',
      label: 'AI in what I build',
      blocks: [
        'I\'ve been building LLM-powered features since 2023. That year, I built my current company\'s first production LLM feature, a RAG support chatbot. Since then I\'ve released multiple AI-driven features, both customer-facing and internal, that have saved thousands of hours of manual labor and hundreds of thousands of dollars.',
        'In 2023, building with LLMs felt like the wild west. There wasn\'t much information on the web about how to do things yet, so I spent a lot of time trying things, testing them, and pivoting. That experience taught me a lot about how to approach building AI features, structure them in code, evaluate them effectively, and balance costs with benefits. It also showed me there\'s a surprising amount of creativity involved alongside the technical side.',
        'There\'s a lot more information out there now, but today doesn\'t feel much different. The technology is moving so fast that what you built 3 months ago might already be completely outdated. It\'s not just the models, but also the capabilities providers expose through their APIs and the best practices others have discovered. Staying up to date and sharing knowledge has been key, and I use AI for that too.',
      ],
      projectsLabel: 'See it in projects',
      projects: ['support-agent', 'triage-eval', 'site-quality', 'content-audit'],
    },
    workflow: {
      id: 'workflow',
      index: '02 / 02',
      label: 'AI in how I build',
      blocks: [
        { type: 'lead', text: 'It\'s crazy how quickly our profession has been flipped on its head.' },
        'When the earlier versions of Chat and Claude came out, I used them pretty frequently in the browser while I wrote code. Then when chat interfaces moved into IDEs, I\'d let AI write some of the code while I kept a close watch, manually signing off on every line. Today I have agents watching other agents as they implement entire features, and I review PRs.',
        'I\'ve always taken a lot of pride in my code, not just in how it works but also in how it reads. I know engineers who think that\'s silly, but it\'s my preference. It\'s still important to me, even though AI is writing my code for me now.',
        'Through a system of skills, rules, hooks, and loops, I\'ve essentially tried to make the agents writing my code an extension of me. They consider the same things and make the same choices I would during design and planning. They write the code how I\'d write it and catch my nits in review. And they get better at all of this over time with my feedback.',
        'As the landscape evolves and output expectations rise, I put more and more effort into designing that system so that the actual product output multiplies. As I continue to iterate on it, the mantra at the front of my mind is:',
        { type: 'quote', text: 'increase volume and efficiency, sustain quality, reduce review time.' },
        { type: 'closing', text: 'I think this is the future of software engineering: product-focused thinking and system design on one side, harness engineering on the other.' },
      ],
    },
  },
}
