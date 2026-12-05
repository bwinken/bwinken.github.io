import type { LocaleContent } from './types';

export const zh: LocaleContent = {
  meta: {
    title: '馬咏治 Win-Ken Beh｜AI 團隊負責人',
    description: 'AI 團隊負責人，具 IC 設計背景，負責企業內部的 AI 應用、模型推論服務與資料平台。臺大電子所博士。',
  },
  name: '馬咏治',
  altName: 'Win-Ken (Kane) Beh',
  tagline: '喜歡把東西做出來，解決實際的問題。',
  statement:
    '從 IC 設計走到 AI。求學時以 Verilog 做數位電路，現在在 IC 設計公司帶領 AI 團隊，負責內部的 AI 應用、模型推論服務與資料平台。',
  scaleTitle: '從零開始，到全公司都在用。',
  highlights: [
    { icon: 'category', value: '5 人', label: '跨領域 AI 團隊，從零組建' },
    { icon: 'domain', value: '數百人', label: '每天使用自建的推論服務' },
    { icon: 'monitoring', value: '10 萬+', label: '每日推論請求' },
    { icon: 'database', value: '數十 TB', label: '資料平台規模，從數 GB 起步' },
  ],
  experience: [
    {
      org: '瑞鼎科技',
      logo: '/logos/raydium.svg',
      period: '2023.07 – 現在',
      roles: [
        { title: '副理・AI 團隊負責人', period: '2026 – 現在' },
        { title: '高級工程師・AI 團隊負責人', period: '2025 – 2026' },
        { title: '高級工程師', period: '2023.07 – 2025' },
      ],
      groups: [
        {
          title: '團隊',
          points: ['從零組建 AI 團隊，目前 **5 人**，負責資源爭取、招募與技術方向'],
        },
        {
          title: '平台與流程',
          points: [
            '建置公司內部的模型推論服務，地端 GPU 與雲端混合部署；全公司使用，日活**數百人**，每日請求逾 **10 萬次**',
            '建置資料中台並導入資料治理，資料量由數 GB 成長至**數十 TB**',
            // TODO: 補上 SDLC 的具體內容（例如 code review、CI/CD、評測、上線審核）
            '制定部門軟體開發流程（SDLC），統一 AI 專案從開發到上線的作法',
          ],
        },
        {
          title: 'AI 應用',
          points: [
            '獨立開發 EDA 工具問答系統，以多 Agent 架構檢索約 **7 萬頁** EDA 工具文件',
            '建立約 **10 萬頁**技術 PDF 的解析與檢索流程，可處理複雜圖表，回答附原文出處',
          ],
        },
      ],
    },
    {
      org: '群聯電子',
      logo: '/logos/phison.png',
      period: '2022',
      roles: [{ title: '實習生', period: '2022' }],
      groups: [{ points: ['研究 AOI 檢測的訓練資料精簡方法'] }],
    },
  ],
  // 學歷由新到舊；頁面上會反過來，由左到右照時間排
  education: [
    {
      degree: '電子工程學研究所 博士',
      school: '國立臺灣大學',
      logo: '/logos/ntu.png',
      period: '2018 – 2023',
      note: '碩士逕讀博士，研究方向：穿戴式裝置、生醫訊號處理',
    },
    {
      degree: '電機工程學系 學士',
      school: '國立臺灣大學',
      logo: '/logos/ntu.png',
      period: '2014 – 2018',
    },
  ],
  // 依黃仁勳的 AI 五層蛋糕：由上到下 應用 → 模型 → 基礎設施 → 晶片 → 能源；沒有的層留空；管理貫穿各層
  skills: {
    layers: [
      { icon: 'apps', category: '應用', items: ['LLM 應用', 'RAG', '多 Agent 系統', '文件解析', 'Python', 'FastAPI'] },
      { icon: 'neurology', category: '模型', items: ['PyTorch', '深度學習'] },
      { icon: 'dns', category: '基礎設施', items: ['模型推論服務', '混合雲部署', 'GPU 資源管理', '資料中台', '資料治理', 'Docker'] },
      { icon: 'memory', category: '晶片', items: ['Verilog'] },
      { icon: 'bolt', category: '能源', items: [] },
    ],
    across: { icon: 'groups', category: '管理', note: '貫穿各層', items: ['團隊組建', '技術規劃', 'SDLC', '計畫提案與執行'] },
  },
  // 實驗室管理與計畫（顯示在學歷下方）
  lab: {
    summary: '博士班期間擔任實驗室 Lab Manager，參與計畫提案，並統籌計畫執行與研究生分工。',
    stats: [
      { value: '3+', label: '產學合作計畫提案' },
      { value: '2+', label: '科技部計畫' },
      { value: '3–5 人', label: '帶領研究生' },
    ],
  },
  // 助教經驗（顯示在學歷下方）
  teaching: {
    summary: '研究所期間擔任以下課程助教，負責教材製作、課堂授課、作業與考題設計，並帶領實驗課與 Verilog 實作指導。',
    courses: [
      { name: '邏輯設計與交換電路', note: 'Switching Circuits and Logic Design' },
      { name: '數位系統設計', note: 'Digital System Design (DSD)' },
      { name: '高等積體電路設計', note: 'Advanced VLSI Design (AVLSI)' },
    ],
  },
  // 代表論文（顯示在學歷下方），依 Google Scholar 引用數排序；完整列表連到 Google Scholar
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
  resume: '/resume/',
  ui: {
    nav: { experience: '經歷', skills: '技能', education: '學歷', contact: '聯絡' },
    experience: '經歷',
    education: '學歷',
    skills: '技能',
    skillsLead: '以 AI 的五層架構盤點，從晶片一路到應用。',
    publications: '代表論文',
    lab: '實驗室管理與計畫',
    teaching: '助教經驗',
    allPublications: '完整論文列表',
    contact: '聯絡',
    contactLead: '對 AI 團隊管理、企業 AI 平台相關的機會有興趣，歡迎來信。',
    scrollHint: '往下捲動',
    emailMe: '寄信',
    copyEmail: '複製 Email',
    copied: '已複製 Email',
    resume: '履歷',
    printResume: '列印／存成 PDF',
    backToSite: '回到網站',
    photoAlt: '馬咏治的照片',
    switchLanguage: 'English',
    toggleTheme: '切換深色／淺色模式',
    lastUpdated: '最後更新',
  },
};
