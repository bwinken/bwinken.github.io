import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'Win-Ken (Kane) Beh | AI Team Lead',
    description:
      'AI team lead at Raydium. Building enterprise AI capability from the ground up: AI applications, model inference, data platform and development process. PhD, National Taiwan University.',
  },
  name: 'Win-Ken (Kane) Beh',
  initial: 'W',
  headline: 'AI Team Lead · Raydium',
  summary: 'Building enterprise AI capability from the ground up: AI applications, model inference, data platform and development process.',
  stats: [
    { value: '5', label: 'people on the AI team, built from scratch' },
    { value: 'Hundreds', label: 'daily active users of the inference service' },
    { value: '100k+', label: 'inference requests per day' },
    { value: 'Tens of TB', label: 'on the data platform' },
  ],
  work: [
    {
      icon: 'smart_toy',
      area: 'AI applications',
      title: 'AI application development',
      points: [
        'EDA tool assistant: multi-agent document QA over ~70k pages of EDA tool documentation (designed and built solo)',
        'Large-scale document processing: automated parsing of ~100k PDF pages with complex figures and tables',
        'Agentic RAG: clarify → retrieve → aggregate evidence, with sources cited in every answer',
      ],
    },
    {
      icon: 'cloud',
      area: 'Platform',
      title: 'Model inference service',
      points: [
        'Self-hosted model inference on a hybrid-cloud architecture (on-prem GPUs + cloud)',
        'Shared company-wide by internal AI applications and employees',
      ],
      metric: 'Hundreds of DAU · 100k+ requests/day',
    },
    {
      icon: 'database',
      area: 'Data',
      title: 'Data platform & governance',
      points: ['Built the enterprise data platform as the single data source for AI applications', 'Established data governance'],
      metric: 'Data: a few GB → tens of TB',
    },
    {
      icon: 'account_tree',
      area: 'Process',
      title: 'Development process (SDLC)',
      points: ['Established the department’s software development lifecycle', 'Standardized how AI projects go from requirements to production'],
    },
  ],
  experience: [
    {
      org: 'Raydium Semiconductor',
      period: 'Jul 2023 – Present',
      roles: [
        {
          title: 'Deputy Manager, AI Team Lead',
          period: '2025 – Present',
          points: [
            'Lead a five-person AI team covering AI applications, inference, the data platform and the development process',
            'Set the team’s technical direction; secure resources and headcount',
          ],
        },
        { title: 'Senior Engineer', period: 'Jul 2023 – 2025', points: ['Built the company’s first AI applications from scratch'] },
      ],
    },
    {
      org: 'Phison Electronics',
      period: '2022',
      roles: [{ title: 'Intern', period: '2022', points: ['Training-data reduction for AOI inspection'] }],
    },
  ],
  education: [
    {
      degree: 'Ph.D., Electronics Engineering',
      school: 'National Taiwan University',
      period: '2018 – 2023',
      note: 'Direct entry from B.S. · Research: algorithms',
    },
    { degree: 'B.S., Electrical Engineering', school: 'National Taiwan University', period: '2014 – 2018' },
  ],
  skills: [
    { icon: 'groups', category: 'Leadership', items: ['Building and leading teams', 'Technical direction', 'Development process (SDLC)'] },
    { icon: 'smart_toy', category: 'AI', items: ['LLM applications', 'RAG', 'Multi-agent systems', 'Document parsing'] },
    { icon: 'hub', category: 'Platform & data', items: ['Model inference', 'Hybrid cloud', 'Data platforms', 'Data governance', 'GPU resource management'] },
    { icon: 'code', category: 'Development', items: ['Python', 'PyTorch', 'FastAPI', 'Docker'] },
    { icon: 'school', category: 'Background', items: ['Algorithms', 'IC design'] },
  ],
  // TODO: add papers from Google Scholar; the section is hidden while this is empty
  publications: [],
  resume: '',
  ui: {
    nav: { work: 'Work', experience: 'Experience', education: 'Education', skills: 'Skills', contact: 'Contact' },
    work: 'Selected work',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    publications: 'Publications',
    contact: 'Contact',
    contactText: 'The best way to reach me is by email.',
    emailMe: 'Email me',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    resume: 'CV',
    photoAlt: 'Photo of Win-Ken Beh',
    switchLanguage: '中文',
    toggleTheme: 'Toggle dark / light theme',
    lastUpdated: 'Last updated',
  },
};
