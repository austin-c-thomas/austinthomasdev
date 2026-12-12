import { links as aboutLinks } from '@/content/about.js'

export const name = 'Austin Thomas'

export const roleLabel = 'Senior Software Engineer, Applied AI'

export const links = {
  email: aboutLinks.email,
  linkedIn: aboutLinks.linkedIn,
  github: aboutLinks.github,
  resume: aboutLinks.resumePath,
}

export const hero = {
  headline: 'I build AI tools that take real work off people\'s plates.',
  support:
    'Since putting Ezoic\'s first LLM into production in 2023, I\'ve built and owned the systems behind support, triage, and site quality.',
  primaryCta: {
    label: 'Resume',
    href: links.resume,
    external: true,
  },
  secondaryCtas: [
    {
      label: 'See the work',
      href: '#agent-engine',
      external: false,
    },
    {
      label: 'Email',
      href: links.email,
      external: false,
    },
  ],
}
