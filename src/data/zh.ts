import type { LocaleContent } from './types';

export const zh: LocaleContent = {
  meta: {
    title: '馬咏治 Win-Ken Beh｜AI 團隊負責人',
    description:
      '瑞鼎科技 AI 團隊負責人。從零組建 AI 團隊，負責公司內部的 AI 應用、推論服務、資料平台與開發流程。臺大電子所博士。',
  },
  name: '馬咏治',
  altName: 'Win-Ken (Kane) Beh',
  headline: 'AI 團隊負責人・瑞鼎科技',
  intro: [
    '我在瑞鼎科技帶領 AI 團隊。公司的 AI 是從零開始的，從爭取資源、找人到決定方向，都由我一路推動。現在團隊 5 人，負責公司內部的 AI 應用、推論服務、資料平台與開發流程。',
    '我習慣先處理眼前最卡的那個問題：一開始做 AI 應用，發現瓶頸在資料，就把資料平台建起來；接著瓶頸轉到開發流程，就在部門裡建立 SDLC。',
  ],
  stats: [
    { value: '5 人', label: 'AI 團隊，從零組建' },
    { value: '數百人', label: '推論服務每日活躍使用者' },
    { value: '10 萬+', label: '每日推論請求' },
    { value: '數十 TB', label: '資料平台規模，起步時為數 GB' },
  ],
  work: [
    {
      area: 'AI 應用',
      title: '先做出工程師每天用得到的 AI 應用',
      body: '團隊的第一批成果，是讓工程師能直接用自然語言查詢大量技術文件。',
      points: [
        'EDA 工具助理（獨立設計與開發）：多 Agent 文件問答，從約 7 萬頁 EDA 工具文件中找出答案，用於技術支援與除錯。',
        '大規模文件檢索：自動解析約 10 萬頁含複雜圖表的 PDF，依「釐清問題 → 檢索 → 彙整證據」的流程回答，每個答案都附出處。',
      ],
    },
    {
      area: '資料',
      title: '瓶頸變成資料，就把資料平台建起來',
      body: '應用做到一定程度，品質開始受限於資料。我建置了公司的資料中台，並建立資料治理機制，讓各項 AI 應用有一致、可靠的資料來源。',
      result: '資料量從數 GB 成長到數十 TB',
    },
    {
      area: '開發流程',
      // TODO: 補上 SDLC 的具體內容（例如 code review、CI/CD、評測、上線審核）與帶來的改變
      title: '瓶頸轉到開發流程，就建立 SDLC',
      body: '專案變多之後，開發流程成了新的瓶頸。我在部門內建立軟體開發流程（SDLC），讓專案從需求、開發到上線有一致的做法。',
    },
    {
      area: '平台',
      title: '全公司共用的推論服務',
      body: '自建模型推論服務，採混合雲架構（地端 GPU 加雲端），公司內部的 AI 應用和同仁都透過它使用模型。',
      result: '全公司使用，每日數百位活躍使用者、十萬次以上請求，使用量仍在快速成長',
    },
  ],
  experience: [
    {
      org: '瑞鼎科技',
      period: '2023.07 – 現在',
      roles: [
        {
          title: '副理・AI 團隊負責人',
          period: '2025 – 現在',
          note: '帶領 5 人 AI 團隊，負責 AI 應用、推論服務、資料平台與開發流程',
        },
        { title: '高級工程師', period: '2023.07 – 2025', note: '從零開始開發公司的 AI 應用' },
      ],
    },
    {
      org: '群聯電子',
      period: '2022',
      roles: [{ title: '實習生', period: '2022', note: 'AOI 檢測的訓練資料精簡方法' }],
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
    { category: '管理', items: ['團隊組建與領導', '技術方向規劃', '開發流程（SDLC）'] },
    { category: 'AI', items: ['LLM 應用', 'RAG', '多 Agent 系統', '文件解析'] },
    { category: '平台與資料', items: ['模型推論服務', '混合雲架構', '資料平台', '資料治理', 'GPU 資源管理'] },
    { category: '開發', items: ['Python', 'PyTorch', 'FastAPI', 'Docker'] },
    { category: '背景', items: ['演算法', 'IC 設計'] },
  ],
  // TODO: 從 Google Scholar 補上論文；留空時整個區塊不會顯示
  publications: [],
  resume: '',
  ui: {
    work: '主要工作',
    experience: '經歷',
    education: '學歷',
    skills: '技能',
    publications: '論文',
    resume: '履歷',
    photoAlt: '馬咏治的照片',
    switchLanguage: 'English',
    contact: '聯絡',
    contactText: '歡迎透過 Email 與我聯絡。',
    lastUpdated: '最後更新',
  },
};
