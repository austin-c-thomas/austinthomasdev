import { links as aboutLinks } from '@/content/about.js'

export const name = 'Austin Thomas'

export const roleLabel = 'Senior Software Engineer · San Diego, CA'

export const links = {
  email: aboutLinks.email,
  linkedIn: aboutLinks.linkedIn,
  github: aboutLinks.github,
  resume: aboutLinks.resumePath,
}

export const hero = {
  headline: 'Austin Thomas',
  tagline: 'I build production systems end to end, and I measure whether they worked.',
  statement:
    'Since 2021 I\'ve built the platform behind publisher support at Ezoic: Go services, Vue apps, the AWS infrastructure under them, and the AI agents that now handle about three quarters of inbound support. The AI work alone has saved more than 21,000 staff hours.',
  primaryCta: {
    label: 'View resume',
    href: links.resume,
    external: true,
  },
  secondaryCta: {
    label: 'See projects',
    href: '#projects',
    external: false,
  },
}

export const contact = {
  title: 'Let\'s talk.',
  blurb:
    'If you\'re hiring for a senior engineering role, or want to compare notes on agents and evals, email is the fastest way to reach me.',
}
