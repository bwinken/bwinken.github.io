export type Locale = 'zh' | 'en';

/** 頁首下方的關鍵數字 */
export interface Stat {
  value: string;
  label: string;
}

/** 「主要工作」裡的一項：依時間順序寫，讀起來是一條故事線 */
export interface WorkItem {
  /** 小標籤，例如「AI 應用」 */
  area: string;
  title: string;
  /** 一兩句話：為什麼做、做了什麼 */
  body: string;
  /** 具體項目，選填 */
  points?: string[];
  /** 成果，會以粗體顯示在最後，選填 */
  result?: string;
}

/** 同一家公司內的職位（新的在前） */
export interface Role {
  title: string;
  period: string;
  note?: string;
}

export interface Experience {
  org: string;
  period: string;
  roles: Role[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  link?: string;
}

/** 每種語言各一份的內容 */
export interface LocaleContent {
  meta: { title: string; description: string };
  /** 頁面最上方的大名 */
  name: string;
  /** 大名旁邊的另一種寫法（例如中文版放英文名），選填 */
  altName?: string;
  /** 姓名下方的一行：職稱・公司 */
  headline: string;
  /** 自我介紹，每個元素是一段；可以直接寫 HTML */
  intro: string[];
  stats: Stat[];
  work: WorkItem[];
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  publications: Publication[];
  /** 履歷 PDF 路徑（放在 public/ 底下），留空就不顯示 */
  resume?: string;
  ui: {
    work: string;
    experience: string;
    education: string;
    skills: string;
    publications: string;
    resume: string;
    photoAlt: string;
    switchLanguage: string;
    contact: string;
    contactText: string;
    lastUpdated: string;
  };
}
