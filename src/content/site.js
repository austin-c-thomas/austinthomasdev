import { links as aboutLinks } from '@/content/about.js'

export const name = 'Austin Thomas'

export const roleLabel = 'Senior Software Engineer · San Diego, CA'

export const links = {
  email: aboutLinks.email,
  linkedIn: aboutLinks.linkedIn,
  github: aboutLinks.github,
  resume: aboutLinks.resumePath,
}

// First production LLM went live mid-2023.
const AI_PRODUCTION_START = new Date(2023, 6, 1)

export const yearsShippingProductionAi = (now = new Date()) => {
  const years = Math.floor((now.getTime() - AI_PRODUCTION_START.getTime()) / (365.25 * 24 * 60 * 60 * 1000))
  return `${Math.max(years, 1)}+`
}

export const hero = {
  headline: 'Austin Thomas',
  tagline: 'I build and own production systems and AI tools end to end.',
  statement:
    'I\'ve spent the last five years building support platforms end to end: Go services, Vue apps, cloud infrastructure, and production AI tools that have saved more than 21,000 staff hours.',
  metrics: [
    { value: '21,000+', label: 'staff hours saved' },
    { value: '5', label: 'production AI systems owned' },
    { id: 'ai-years', label: 'years shipping production AI' },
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
