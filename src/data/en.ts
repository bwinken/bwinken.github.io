import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'Win-Ken (Kane) Beh, PhD | AI Team Lead',
    description:
      'AI team lead at Raydium. Built the team from scratch; owns AI applications, in-house inference across on-prem and multi-cloud, and a lakehouse data platform. PhD, National Taiwan University.',
  },
  name: 'Win-Ken (Kane) Beh',
  intro: [
    'I lead the AI team at Raydium, currently five people. The team started from nothing; I secured the resources and headcount and set the direction. We began by building AI applications, found that data was the bottleneck, and built a lakehouse data platform with data governance. Then the bottleneck moved to how we shipped, so I set up an SDLC for the department. Today our self-hosted inference service, running on-prem and across multiple clouds, is used across the company: several hundred daily users and over 100,000 requests a day.',
    'I studied Electrical Engineering at National Taiwan University and went straight from my bachelor’s into the PhD program at NTU’s Graduate Institute of Electronics Engineering, researching algorithms, and I have a background in IC design. After graduating I moved into AI, joining Raydium as a Senior Engineer in 2023 and leading its AI team since 2025.',
  ],
  experience: [
    {
      role: 'Deputy Manager, AI Team Lead',
      org: 'Raydium',
      period: 'Jul 2023 – Present',
      highlights: [
        'Joined as a Senior Engineer in 2023; leading the AI team since 2025, built from scratch to five people',
        'Started with AI applications: multi-agent document QA and agentic RAG',
        'Found data was the bottleneck; built a lakehouse platform and data governance, growing from a few GB to tens of TB',
        'When the bottleneck moved to the development process, set up an SDLC for the department',
        'Self-hosted inference (on-prem + multi-cloud) used company-wide: several hundred daily users, 100k+ requests a day and still growing fast',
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
      description: 'A self-hosted model inference service running on on-prem GPUs and multiple clouds. Used across the company by several hundred people a day, handling over 100,000 requests daily, and usage is still growing fast.',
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
