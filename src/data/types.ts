export type Locale = 'zh' | 'en';

/** 可用的圖示名稱，對應 src/components/Icon.astro（Material Symbols Rounded） */
export type IconName =
  | 'smart_toy'
  | 'database'
  | 'cloud'
  | 'account_tree'
  | 'groups'
  | 'trending_up'
  | 'work'
  | 'school'
  | 'code'
  | 'hub'
  | 'mail'
  | 'content_copy'
  | 'dark_mode'
  | 'light_mode'
  | 'translate'
  | 'description'
  | 'arrow_outward'
  | 'check';

/** 頁首下方的關鍵數字；value 裡的第一個數字會有跳動動畫 */
export interface Stat {
  value: string;
  label: string;
}

/** 主要成果卡片 */
export interface WorkItem {
  icon: IconName;
  /** 小標籤，例如「AI 應用」 */
  area: string;
  title: string;
  points: string[];
  /** 量化成果，顯示在卡片底部，選填 */
  metric?: string;
}

/** 同一家公司內的職位（新的在前） */
export interface Role {
  title: string;
  period: string;
  points?: string[];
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
  icon: IconName;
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
  /** 沒有大頭照時，頭像圓圈裡顯示的字 */
  initial: string;
  /** 姓名下方的一行：職稱・公司 */
  headline: string;
  /** 一句話摘要 */
  summary: string;
  stats: Stat[];
  work: WorkItem[];
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  publications: Publication[];
  /** 履歷 PDF 路徑（放在 public/ 底下），留空就不顯示 */
  resume?: string;
  ui: {
    nav: { work: string; experience: string; education: string; skills: string; contact: string };
    work: string;
    experience: string;
    education: string;
    skills: string;
    publications: string;
    contact: string;
    contactText: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
    resume: string;
    photoAlt: string;
    switchLanguage: string;
    toggleTheme: string;
    lastUpdated: string;
  };
}
