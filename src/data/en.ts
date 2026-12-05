import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'Win-Ken (Kane) Beh | AI Team Lead',
    description:
      'AI team lead at Raydium. Built the AI team from scratch; owns internal AI applications, the inference service, the data platform and the development process. PhD, National Taiwan University.',
  },
  name: 'Win-Ken (Kane) Beh',
  headline: 'AI Team Lead · Raydium',
  intro: [
    'I lead the AI team at Raydium. AI at the company started from nothing: I made the case for resources, hired the team and set the direction. The team is now five people and owns our internal AI applications, inference service, data platform and development process.',
    'I tend to work on whatever the tightest bottleneck is. We started with AI applications; when data became the constraint, we built a data platform; when the development process became the constraint, I put an SDLC in place.',
  ],
  stats: [
    { value: '5', label: 'people on the AI team, built from scratch' },
    { value: 'Hundreds', label: 'daily active users of the inference service' },
    { value: '100k+', label: 'inference requests per day' },
    { value: 'Tens of TB', label: 'on the data platform, up from a few GB' },
  ],
  work: [
    {
      area: 'AI applications',
      title: 'Start with AI tools engineers use every day',
      body: 'The team’s first results let engineers query large volumes of technical documentation in plain language.',
      points: [
        'EDA tool assistant (designed and built solo): multi-agent document QA that finds answers in ~70k pages of EDA tool documentation, used for support and troubleshooting.',
        'Document retrieval at scale: automated parsing of ~100k PDF pages with complex figures and tables, answering through a clarify → retrieve → aggregate-evidence pipeline so every answer cites its sources.',
      ],
    },
    {
      area: 'Data',
      title: 'When data became the bottleneck, build a data platform',
      body: 'Past a certain point, application quality was limited by the data. I built the company’s data platform and put data governance in place, so every AI application draws on consistent, reliable data.',
      result: 'Grew from a few GB to tens of TB',
    },
    {
      area: 'Process',
      title: 'When the process became the bottleneck, set up an SDLC',
      body: 'As the number of projects grew, the development process became the next bottleneck. I set up a software development lifecycle (SDLC) for the department so projects go from requirements to production the same way.',
    },
    {
      area: 'Platform',
      title: 'A company-wide inference service',
      body: 'A self-hosted model inference service on a hybrid-cloud architecture (on-prem GPUs plus cloud). Internal AI applications and employees reach models through it.',
      result: 'Used company-wide: hundreds of daily active users and 100k+ requests a day, still growing fast',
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
          note: 'Lead a five-person AI team covering AI applications, inference, the data platform and the development process',
        },
        { title: 'Senior Engineer', period: 'Jul 2023 – 2025', note: 'Built the company’s first AI applications from scratch' },
      ],
    },
    {
      org: 'Phison Electronics',
      period: '2022',
      roles: [{ title: 'Intern', period: '2022', note: 'Training-data reduction for AOI inspection' }],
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
    { category: 'Leadership', items: ['Building and leading teams', 'Technical direction', 'Development process (SDLC)'] },
    { category: 'AI', items: ['LLM applications', 'RAG', 'Multi-agent systems', 'Document parsing'] },
    { category: 'Platform & data', items: ['Model inference', 'Hybrid cloud', 'Data platforms', 'Data governance', 'GPU resource management'] },
    { category: 'Development', items: ['Python', 'PyTorch', 'FastAPI', 'Docker'] },
    { category: 'Background', items: ['Algorithms', 'IC design'] },
  ],
  // TODO: add papers from Google Scholar; the section is hidden while this is empty
  publications: [],
  resume: '',
  ui: {
    work: 'Selected work',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    publications: 'Publications',
    resume: 'CV',
    photoAlt: 'Photo of Win-Ken Beh',
    switchLanguage: '中文',
    contact: 'Contact',
    contactText: 'The best way to reach me is by email.',
    lastUpdated: 'Last updated',
  },
};
