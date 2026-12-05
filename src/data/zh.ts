import type { LocaleContent } from './types';

export const zh: LocaleContent = {
  meta: {
    title: '馬咏治 Win-Ken Beh｜AI 團隊負責人',
    description:
      '瑞鼎科技 AI 團隊負責人。從零建立企業 AI 能力，涵蓋 AI 應用、模型推論服務、資料平台與開發流程。臺大電子所博士。',
  },
  name: '馬咏治',
  altName: 'Win-Ken (Kane) Beh',
  initial: '馬',
  headline: 'AI 團隊負責人・瑞鼎科技',
  summary: '從零建立企業 AI 能力，涵蓋 AI 應用、模型推論服務、資料平台與開發流程。',
  stats: [
    { value: '5 人', label: 'AI 團隊，從零組建' },
    { value: '數百人', label: '推論服務日活躍使用者' },
    { value: '10 萬+', label: '每日推論請求' },
    { value: '數十 TB', label: '資料平台規模' },
  ],
  work: [
    {
      icon: 'smart_toy',
      area: 'AI 應用',
      title: 'AI 應用開發',
      points: [
        'EDA 工具助理：多 Agent 文件問答，涵蓋約 7 萬頁 EDA 工具文件（獨立設計與開發）',
        '大規模文件處理：自動解析約 10 萬頁含複雜圖表的 PDF',
        'Agentic RAG：問題釐清 → 檢索 → 證據彙整，回答皆附出處',
      ],
    },
    {
      icon: 'cloud',
      area: '平台',
      title: '模型推論服務',
      points: [
        '自建模型推論服務，採混合雲架構（地端 GPU＋雲端）',
        '全公司共用，支援內部 AI 應用與同仁日常使用',
      ],
      metric: '日活數百人・每日 10 萬+ 請求',
    },
    {
      icon: 'database',
      area: '資料',
      title: '資料平台與資料治理',
      points: ['建置企業資料中台，作為 AI 應用的統一資料來源', '建立資料治理機制'],
      metric: '資料量：數 GB → 數十 TB',
    },
    {
      icon: 'account_tree',
      area: '流程',
      // TODO: 補上 SDLC 的具體內容（例如 code review、CI/CD、評測、上線審核）與成效
      title: '開發流程（SDLC）',
      points: ['建立部門軟體開發流程', '統一 AI 專案從需求、開發到上線的作法'],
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
          points: [
            '帶領 5 人 AI 團隊，負責 AI 應用、推論服務、資料平台與開發流程',
            '規劃團隊技術方向，爭取資源與人力',
          ],
        },
        { title: '高級工程師', period: '2023.07 – 2025', points: ['從零開發公司的 AI 應用'] },
      ],
    },
    {
      org: '群聯電子',
      period: '2022',
      roles: [{ title: '實習生', period: '2022', points: ['AOI 檢測的訓練資料精簡方法'] }],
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
    { icon: 'groups', category: '管理', items: ['團隊組建與領導', '技術方向規劃', '開發流程（SDLC）'] },
    { icon: 'smart_toy', category: 'AI', items: ['LLM 應用', 'RAG', '多 Agent 系統', '文件解析'] },
    { icon: 'hub', category: '平台與資料', items: ['模型推論服務', '混合雲架構', '資料平台', '資料治理', 'GPU 資源管理'] },
    { icon: 'code', category: '開發', items: ['Python', 'PyTorch', 'FastAPI', 'Docker'] },
    { icon: 'school', category: '背景', items: ['演算法', 'IC 設計'] },
  ],
  // TODO: 從 Google Scholar 補上論文；留空時整個區塊不會顯示
  publications: [],
  resume: '',
  ui: {
    nav: { work: '成果', experience: '經歷', education: '學歷', skills: '技能', contact: '聯絡' },
    work: '主要成果',
    experience: '經歷',
    education: '學歷',
    skills: '技能',
    publications: '論文',
    contact: '聯絡',
    contactText: '歡迎透過 Email 聯絡。',
    emailMe: '寄信給我',
    copyEmail: '複製 Email',
    copied: '已複製 Email',
    resume: '履歷',
    photoAlt: '馬咏治的照片',
    switchLanguage: 'English',
    toggleTheme: '切換深色／淺色模式',
    lastUpdated: '最後更新',
  },
};
