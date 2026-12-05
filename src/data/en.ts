import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'Win-Ken (Kane) Beh | AI Team Lead',
    description:
      'AI team lead with a background in IC design, responsible for internal AI applications, model inference and the data platform. PhD, National Taiwan University.',
  },
  name: 'Win-Ken (Kane) Beh',
  tagline: 'I like building things that solve real problems.',
  statement:
    'From IC design to AI. Trained in digital design with Verilog in grad school, I now lead the AI team at an IC design company, responsible for internal AI applications, model inference and the data platform.',
  scaleTitle: 'From nothing to company-wide.',
  highlights: [
    { icon: 'category', value: '5', label: 'people on a cross-functional AI team, built from scratch' },
    { icon: 'domain', value: 'Hundreds', label: 'of people use our inference service every day' },
    { icon: 'monitoring', value: '100k+', label: 'inference requests a day' },
    { icon: 'database', value: 'Tens of TB', label: 'on the data platform, up from a few GB' },
  ],
  experience: [
    {
      org: 'Raydium Semiconductor',
      logo: '/logos/raydium.svg',
      period: 'Jul 2023 – Present',
      roles: [
        { title: 'Deputy Manager, AI Team Lead', period: '2026 – Present' },
        { title: 'Senior Engineer, AI Team Lead', period: '2025 – 2026' },
        { title: 'Senior Engineer', period: 'Jul 2023 – 2025' },
      ],
      groups: [
        {
          title: 'Team',
          points: ['Built the AI team from scratch, now **five people**; responsible for resources, hiring and technical direction'],
        },
        {
          title: 'Platform & process',
          points: [
            'Built the internal model-inference service on on-prem GPUs and cloud; used company-wide by **several hundred people** a day, **over 100k requests** daily',
            'Built the data platform and introduced data governance; data grew from a few GB to **tens of TB**',
            'Defined the department’s SDLC for taking AI projects from development to production',
          ],
        },
        {
          title: 'AI applications',
          points: [
            'Designed and built, solo, a multi-agent QA system over **~70k pages** of EDA tool documentation',
            'Built parsing and retrieval for **~100k pages** of technical PDFs, including complex figures, with answers cited to source',
          ],
        },
      ],
    },
    {
      org: 'Phison Electronics',
      logo: '/logos/phison.png',
      period: '2022',
      roles: [{ title: 'Intern', period: '2022' }],
      groups: [{ points: ['Researched training-data reduction for AOI inspection'] }],
    },
  ],
  // 學歷由新到舊；頁面上會反過來，由左到右照時間排
  education: [
    {
      degree: 'Ph.D., Electronics Engineering',
      school: 'National Taiwan University',
      logo: '/logos/ntu.png',
      period: '2018 – 2023',
      note: 'Fast-tracked from M.S. to Ph.D.; research on biomedical signal processing for wearables',
    },
    {
      degree: 'B.S., Electrical Engineering',
      school: 'National Taiwan University',
      logo: '/logos/ntu.png',
      period: '2014 – 2018',
    },
  ],
  // Jensen Huang's five-layer AI cake, top to bottom: applications → models → infrastructure → chips → energy; empty layers stay empty; leadership spans all layers
  skills: {
    layers: [
      { icon: 'apps', category: 'Applications', items: ['LLM applications', 'RAG', 'Multi-agent systems', 'Document parsing', 'Python', 'FastAPI'] },
      { icon: 'neurology', category: 'Models', items: ['PyTorch', 'Deep learning'] },
      { icon: 'dns', category: 'Infrastructure', items: ['Model inference', 'Hybrid-cloud deployment', 'GPU resource management', 'Enterprise data platform', 'Data governance', 'Docker'] },
      { icon: 'memory', category: 'Chips', items: ['Verilog'] },
      { icon: 'bolt', category: 'Energy', items: [] },
    ],
    across: { icon: 'groups', category: 'Leadership', note: 'Across every layer', items: ['Team building', 'Technical planning', 'SDLC', 'Proposals & delivery'] },
  },
  // Lab management and research projects (shown under Education)
  lab: {
    summary: 'Lab manager during the Ph.D.: contributed to project proposals, coordinated project execution and organized the work of graduate students.',
    stats: [
      { value: '3+', label: 'industry–academia project proposals' },
      { value: '2+', label: 'MOST-funded research projects' },
      { value: '3–5', label: 'graduate students led' },
    ],
  },
  // Teaching (shown under Education)
  teaching: {
    summary: 'Teaching assistant in graduate school: prepared course materials, taught class sessions, designed homework and exams, and ran lab sessions with hands-on Verilog guidance.',
    courses: [
      { name: 'Switching Circuits and Logic Design' },
      { name: 'Digital System Design (DSD)' },
      { name: 'Advanced VLSI Design (AVLSI)' },
    ],
  },
  // Selected papers (shown under Education), ordered by Google Scholar citations; the full list links to Google Scholar
  publications: [
    {
      title: 'MAUS: A Dataset for Mental Workload Assessment on N-back Task Using Wearable Sensor',
      authors: 'Win-Ken Beh, Yi-Hsuan Wu, An-Yeu (Andy) Wu',
      venue: 'arXiv, 2021',
      link: 'https://arxiv.org/abs/2111.02561',
    },
    {
      title: 'Robust PPG-Based Mental Workload Assessment System Using Wearable Devices',
      authors: 'Win-Ken Beh, Yi-Hsuan Wu, An-Yeu (Andy) Wu',
      venue: 'IEEE Journal of Biomedical and Health Informatics, 2023',
      link: 'https://access.ee.ntu.edu.tw/files/journals/(2023)Robust_PPG-Based_Mental_Workload_Assessment_System_Using_Wearable_Devices.pdf',
    },
    {
      title: 'Quality-Aware Signal Processing Mechanism of PPG Signal for Long-Term Heart Rate Monitoring',
      authors: 'Win-Ken Beh, Yu-Chia Yang, An-Yeu (Andy) Wu',
      venue: 'Sensors, 2024',
      link: 'https://www.mdpi.com/1424-8220/24/12/3901',
    },
  ],
  resume: '/en/resume/',
  ui: {
    nav: { experience: 'Experience', skills: 'Skills', education: 'Education', contact: 'Contact' },
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    skillsLead: 'Mapped to the five layers of AI, from chips up to applications.',
    publications: 'Selected publications',
    lab: 'Lab management & projects',
    teaching: 'Teaching',
    allPublications: 'Full list',
    contact: 'Contact',
    contactLead: 'Open to opportunities in AI team leadership and enterprise AI platforms. Feel free to reach out.',
    scrollHint: 'Scroll',
    emailMe: 'Email',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    resume: 'CV',
    printResume: 'Print / Save as PDF',
    backToSite: 'Back to site',
    photoAlt: 'Photo of Win-Ken Beh',
    switchLanguage: '中文',
    toggleTheme: 'Toggle dark / light theme',
    lastUpdated: 'Last updated',
  },
};
