import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'Win-Ken (Kane) Beh, PhD | AI Team Lead',
    description:
      'AI team lead at Raydium. Built the team from scratch; owns AI applications, in-house inference across on-prem and multi-cloud, and a lakehouse data platform. PhD, National Taiwan University.',
  },
  name: 'Win-Ken (Kane) Beh',
  intro: [
    'I lead the AI team at Raydium, currently five people. We started from nothing: I made the case for resources, hired the team and set its technical direction. The team owns our internal AI applications, a self-hosted inference service that runs on-prem and across multiple clouds, and a lakehouse data platform with data governance. The data on that platform has grown from a few gigabytes to tens of terabytes.',
    'I studied Electrical Engineering at National Taiwan University and went straight from my bachelor’s into the PhD program at NTU’s Graduate Institute of Electronics Engineering, researching algorithms, and I have a background in IC design. After graduating I moved into AI, joining Raydium as a Senior Engineer in 2023 and leading its AI team since 2025.',
  ],
  experience: [
    {
      role: 'Deputy Manager, AI Team Lead',
      org: 'Raydium',
      period: 'Jul 2023 – Present',
      highlights: [
        'Joined as a Senior Engineer in 2023; leading the AI team since 2025 (now five people)',
        'Built the team from scratch: secured resources, hired, and set its technical direction and development process (SDLC)',
        'Built a lakehouse data platform and data governance; data has grown from a few GB to tens of TB',
        'Built an in-house inference service on a hybrid on-prem + multi-cloud architecture',
        'Develop AI applications, including multi-agent document QA and agentic RAG',
      ],
    },
    {
      role: 'Intern',
      org: 'Phison Electronics',
      period: '2022',
      highlights: ['Training-data reduction for AOI inspection'],
    },
  ],
  education: [
    {
      degree: 'Ph.D., Electronics Engineering',
      school: 'National Taiwan University',
      period: '2018 – 2023',
      note: 'Direct PhD (no master’s) · Research: algorithms',
    },
    { degree: 'B.S., Electrical Engineering', school: 'National Taiwan University', period: '2014 – 2018' },
  ],
  skills: [
    { category: 'Team & Process', items: ['Team leadership', 'AI team SDLC'] },
    { category: 'AI Applications', items: ['LLMs', 'RAG', 'Multi-agent systems', 'PDF parsing'] },
    { category: 'Platform', items: ['In-house inference', 'Hybrid on-prem + multi-cloud', 'Docker', 'GPU management'] },
    { category: 'Data', items: ['Lakehouse', 'Data governance', 'Embeddings', 'Vector DBs'] },
    { category: 'Development', items: ['Python', 'PyTorch', 'FastAPI'] },
    { category: 'Background', items: ['Algorithms', 'IC design'] },
  ],
  projectsLead:
    'My work spans AI applications and the inference, data platform and development process that support them.',
  projects: [
    {
      title: 'EDA Tool Assistant: a multi-agent document QA system',
      meta: 'AI application · designed and built solo',
      description:
        'Understands engineers’ questions and finds the right answer in ~70k pages of EDA vendor documentation, improving first-answer accuracy for support and troubleshooting.',
      figure: 'agents',
      highlight: true,
    },
    {
      title: 'In-house inference service',
      meta: 'Platform',
      description: 'A self-hosted model inference service with a hybrid architecture, running on on-prem GPUs and multiple clouds.',
      figure: 'inference',
    },
    {
      title: 'Lakehouse data platform and data governance',
      meta: 'Data',
      description: 'A lakehouse data platform with data governance in place, serving as the data foundation for our AI applications. Data has grown from a few GB to tens of TB.',
      figure: 'lakehouse',
    },
    {
      title: 'Document processing and retrieval at scale',
      meta: 'AI application',
      description:
        'Automated processing of ~100k PDF pages with complex figures and tables, followed by a disambiguation → retrieval → evidence-aggregation agentic RAG pipeline so every answer comes with sources.',
      figure: 'rag',
    },
  ],
  // TODO: add the 11 papers from Google Scholar; the section is hidden while this is empty
  publications: [],
  resume: '',
  ui: {
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    projects: 'Projects',
    publications: 'Publications',
    resume: 'CV',
    photoAlt: 'Photo of Win-Ken Beh',
    switchLanguage: '中文',
    lastUpdated: 'Last updated',
  },
};
