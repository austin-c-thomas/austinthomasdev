export const experience = [
  {
    company: 'Ezoic',
    companyLink: 'https://ezoic.com',
    about: 'Ad-tech platform for website publishers',
    from: '2021',
    to: 'Present',
    roles: [
      {
        title: 'Senior Software Engineer',
        from: '2025',
        to: 'Present',
        summary:
          'Engineering lead for Publisher Success & Support. I set the roadmap, run architecture reviews, and work with product, support, and platform on what gets built next.',
        bullets: [
          'Grew the publisher support agent from a 2023 RAG chatbot into an agent platform that handles about 3/4 of inbound support.',
          'Owned the ground-up rewrite of support.ezoic.com, moving a PHP7-locked codebase to Go, Vue 3, and new Terraform infrastructure.',
          'Built the eval system that decides which support topics the AI can answer on its own, and the pipeline that turned manual site reviews into a quick sign-off.',
        ],
        projects: ['support-agent', 'support-site', 'triage-eval', 'site-quality'],
      },
      {
        title: 'Software Engineer',
        from: '2021',
        to: '2025',
        summary:
          'Full-stack engineer on the support platform: the publisher-facing tools, the internal tools support and account managers use every day, and the services behind both.',
        bullets: [
          'Put Ezoic\'s first LLM into production in 2023 with the support chatbot, then rebuilt the knowledge base as an authoring platform with AI writing tools.',
          'Moved core support services from legacy PHP to Go, and ran migrations on live systems, including an API v2 cutover across about 10 consuming services and a move to OpenSearch.',
          'Built the email ingestion system that put every publisher communication in one place.',
          'Noticed every contractor-facing system handled auth on its own, then proposed and built one shared system.',
          'Found the support platform storing PII in plaintext a few months in and owned the remediation, with zero data loss.',
        ],
        projects: ['support-agent', 'knowledge-base', 'email-processor', 'contractor-login', 'pii-sweep'],
      },
    ],
  },
  {
    company: 'Freelance',
    companyLink: '',
    about: 'Client web work',
    from: '2020',
    to: '2022',
    roles: [
      {
        title: 'Web Developer',
        from: '2020',
        to: '2022',
        summary: '',
        bullets: [
          'Designed and built alignwealthmgmt.com for a San Jose financial advising firm, working directly with the client on content strategy.',
        ],
        projects: ['align-wealth'],
      },
    ],
  },
]
