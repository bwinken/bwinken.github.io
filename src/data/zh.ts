import type { LocaleContent } from './types';

export const zh: LocaleContent = {
  meta: {
    title: '馬咏治 Win-Ken Beh｜AI Team Lead',
    description:
      '瑞鼎科技 AI 團隊負責人，從零組建團隊，負責 AI 應用、地端＋多雲的 in-house 推論服務與 Lakehouse 資料中台。臺大電子所博士。',
  },
  name: 'Win-Ken (Kane) Beh 馬咏治',
  intro: [
    '我在瑞鼎科技帶領 AI 團隊，目前 5 人。團隊是從零開始的，資源、人力和方向都由我一路爭取和決定。我們一開始只做 AI 應用，做著做著發現瓶頸在資料，就把 Lakehouse 資料中台和資料治理建起來；接著瓶頸轉到開發流程，又在部門裡建立了 SDLC。現在我們自建的推論服務（地端加多雲）全公司都在用，每天數百位使用者、十多萬次請求。',
    '我大學讀臺大電機，之後直接逕讀臺大電子所博士班，研究演算法，也有 IC 設計的背景。畢業後轉向 AI，2023 年以高級工程師加入瑞鼎，2025 年起帶領 AI 團隊。',
  ],
  experience: [
    {
      role: '副理・AI 團隊負責人',
      org: '瑞鼎科技',
      period: '2023.07 – 現在',
      highlights: [
        '2023 年以高級工程師加入，2025 年起帶領 AI 團隊；從零組建，目前 5 人',
        '先做 AI 應用：多 Agent 文件問答、Agentic RAG',
        '發現瓶頸在資料，建置 Lakehouse 資料中台與資料治理，資料量從數 GB 成長到數十 TB',
        '接著瓶頸轉到開發流程，在部門建立 SDLC',
        '自建推論服務（地端＋多雲），全公司使用：日活數百人、每日十多萬次請求，仍在快速成長',
      ],
    },
    {
      role: '實習生',
      org: '群聯電子',
      period: '2022',
      highlights: ['AOI 檢測的訓練資料精簡方法'],
    },
  ],
  education: [
    {
      degree: '電子工程學研究所 博士',
      school: '國立臺灣大學',
      period: '2018 – 2023',
      note: '學士逕讀博士・研究方向：演算法',
    },
    { degree: '電機工程學系 學士', school: '國立臺灣大學', period: '2014 – 2018' },
  ],
  skills: [
    { category: '團隊與流程', items: ['團隊領導', 'AI 團隊 SDLC'] },
    { category: 'AI 應用', items: ['LLM', 'RAG', '多 Agent 系統', 'PDF 解析'] },
    { category: '平台', items: ['In-house 推論服務', '地端＋多雲混合架構', 'Docker', 'GPU 管理'] },
    { category: '資料', items: ['Lakehouse 資料中台', '資料治理', 'Embeddings', '向量資料庫'] },
    { category: '開發', items: ['Python', 'PyTorch', 'FastAPI'] },
    { category: '背景', items: ['演算法', 'IC 設計'] },
  ],
  projectsLead: '我的工作橫跨 AI 應用，以及支撐這些應用的推論服務、資料平台和開發流程。',
  projects: [
    {
      title: 'EDA 工具助理：多 Agent 文件問答系統',
      meta: 'AI 應用 · 獨立設計與開發',
      description:
        '能理解工程師的問題，從約 7 萬頁的 EDA 廠商文件中找出正確答案，提升技術支援與除錯時的首答正確率。',
      figure: 'agents',
      highlight: true,
    },
    {
      title: 'In-house 推論服務',
      meta: '平台',
      description: '公司內部自建的模型推論服務，同時運行在地端 GPU 與多個雲端上。全公司都在使用，每天數百位使用者、十多萬次請求，使用量仍在快速成長。',
      figure: 'inference',
    },
    {
      title: 'Lakehouse 資料中台與資料治理',
      meta: '資料',
      description: '以 Lakehouse 架構建置資料中台並建立資料治理機制，作為各項 AI 應用的資料基礎。資料量從最初的數 GB 成長到數十 TB。',
      figure: 'lakehouse',
    },
    {
      title: '大規模文件處理與檢索',
      meta: 'AI 應用',
      description:
        '自動處理約 10 萬頁含複雜圖表的 PDF，再透過「釐清問題 → 檢索 → 彙整證據」的 Agentic RAG 流程，讓每個回答都有出處。',
      figure: 'rag',
    },
  ],
  // TODO: 從 Google Scholar 補上 11 篇論文；留空時整個區塊不會顯示
  publications: [],
  resume: '',
  ui: {
    experience: '經歷',
    skills: '技能',
    education: '學歷',
    projects: '專案',
    publications: '論文',
    resume: '履歷',
    photoAlt: '馬咏治的照片',
    switchLanguage: 'English',
    lastUpdated: '最後更新',
  },
};
