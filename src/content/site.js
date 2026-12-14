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
  tagline: 'I build and own production systems and AI tools end to end.',
  statement:
    'I\'ve spent the last five years building support platforms end to end: Go services, Vue apps, cloud infrastructure, and production AI tools that have saved more than 21,000 staff hours.',
  metrics: [
    { value: '21,000+', label: 'staff hours saved' },
    { value: '5', label: 'production AI systems' },
    { value: '3+', label: 'years shipping production AI' },
  ],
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
