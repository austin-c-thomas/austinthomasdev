export const about = {
  paragraphs: [
    'I lead engineering for Publisher Success & Support at Ezoic. I set the roadmap with product and support, run architecture reviews, and still write a lot of the code for the systems I own.',
    'I got here sideways. I studied business (entrepreneurship), then came into software through a bootcamp in 2021. It shows in how I work: before I build something I want to know who it\'s for and what it should change, and after it ships I track whether it did.',
    'I like owning the whole thing: the schema, the service, the UI, the Terraform, the alarms. If I built it, I want to be the first to know when it breaks.',
    'Outside work I\'m a husband and a dad of two, and we spend as much time outside as we can.',
  ],
  facts: [
    { label: 'Based in', value: 'San Marcos, CA' },
    { label: 'Focus', value: 'Full stack + applied AI' },
  ],
  stackLabel: 'What I work with',
  stack: [
    { group: 'Backend', items: ['Go', 'PHP', 'MySQL'] },
    { group: 'Frontend', items: ['Vue 3', 'TypeScript', 'JavaScript'] },
    { group: 'Infrastructure', items: ['AWS', 'Terraform', 'Docker'] },
    {
      group: 'AI',
      // Named providers beat a vague "LLM APIs" for resume filters; the "I build
      // clients and evals from scratch" story lives in the projects and AI section.
      items: ['OpenAI', 'Anthropic', 'OpenSearch', 'Cursor', 'Claude Code'],
    },
  ],
  photoAlt: 'Austin Thomas',
}

export const links = {
  email: 'mailto:austinthomas.dev@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/austin-c-thomas',
  github: 'https://github.com/austin-c-thomas',
  resumePath: '/resume.pdf',
  siteRepo: 'https://github.com/austin-c-thomas/austinthomasdev',
}
