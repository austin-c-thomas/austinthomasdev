// One narrative per role (site is not a resume). Project chips still link into highlights.
export const experience = [
  {
    title: 'Senior Software Engineer',
    company: 'Ezoic',
    companyLink: 'https://ezoic.com',
    from: '2025',
    to: 'Present',
    summary:
      'Engineering lead for Publisher Success & Support: roadmap, architecture reviews, and prioritization with product, support, and platform. I design, build, and own multiple production AI systems, both publisher-facing and internal: the support agent platform that handles about three quarters of inbound support, the eval system that decides when AI can answer on its own, the site-quality pipeline that turned a 45-minute review into a five-minute sign-off, and the content-audit service that keeps agent knowledge current as the product ships. Together those systems have saved more than 21,000 staff hours and still climbing. On the platform side I owned the rewrite of support.ezoic.com from a PHP7-locked helpdesk to Go, Vue 3, and Terraform, cutting 5xx errors about 97% and AWS hosting cost about a third.',
    projects: ['support-agent', 'support-site', 'triage-eval', 'site-quality', 'content-audit'],
  },
  {
    title: 'Software Engineer',
    company: 'Ezoic',
    companyLink: 'https://ezoic.com',
    from: '2021',
    to: '2025',
    summary:
      'Full-stack engineer on the support platform: publisher-facing tools, the internal tooling support and account managers use daily, and the services behind both. Put the company\'s first LLM into production in 2023 with the support chatbot, then rebuilt the knowledge base as an authoring platform with AI writing tools. Moved core services from legacy PHP to Go on live systems, including an API v2 cutover across about 10 consuming services and a move to OpenSearch. Built email ingestion so publisher mail landed in tickets instead of inboxes, proposed and shipped a shared contractor login after every contractor-facing system had grown its own auth, and owned a plaintext-PII remediation with zero data loss.',
    projects: ['support-agent', 'email-processor', 'contractor-login', 'pii-sweep'],
  },
  {
    title: 'Freelance Web Developer',
    company: '',
    companyLink: '',
    from: '2020',
    to: '2022',
    summary:
      'Designed and built alignwealthmgmt.com for a San Jose financial advising firm, working directly with the client on content strategy and the full site.',
    projects: ['align-wealth'],
  },
]
