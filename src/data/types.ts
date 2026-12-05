export type Locale = 'zh' | 'en';

/** 可用的圖示名稱，對應 src/components/Icon.astro（Material Symbols Rounded） */
export type IconName =
  | 'mail'
  | 'content_copy'
  | 'dark_mode'
  | 'light_mode'
  | 'translate'
  | 'description'
  | 'arrow_outward'
  | 'keyboard_arrow_down'
  | 'category'
  | 'domain'
  | 'monitoring'
  | 'database' | 'neurology' | 'memory' | 'cloud' | 'code' | 'groups' | 'science' | 'apps' | 'dns' | 'bolt';

/** 「規模」區塊的大數字 */
export interface Highlight {
  /** 數字上方的小圖示 */
  icon: IconName;
  value: string;
  label: string;
}

/** 同一家公司內的職位（新的在前） */
export interface Role {
  title: string;
  period: string;
}

/** 經歷裡的一組重點，例如「團隊」「平台與流程」；只有一組時 title 可省略 */
export interface ExperienceGroup {
  title?: string;
  /** 一行一點；用 **兩個星號** 包住的文字會加粗（例如關鍵數字） */
  points: string[];
}

export interface Experience {
  org: string;
  /** 公司 logo，放在 public/logos/ 底下，例如 '/logos/raydium.svg'；留空就不顯示 */
  logo?: string;
  period: string;
  roles: Role[];
  groups: ExperienceGroup[];
}

export interface Education {
  degree: string;
  school: string;
  /** 學校 logo，放在 public/logos/ 底下；留空就不顯示 */
  logo?: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  icon: IconName;
  category: string;
  /** 名稱下方的小字 */
  note?: string;
  items: string[];
}

/** 技能依黃仁勳的「AI 五層蛋糕」盤點：由上到下 應用 → 模型 → 基礎設施 → 晶片 → 能源，另有一欄貫穿各層 */
export interface Skills {
  /** 由上（應用）到下（能源）排列；沒有相關技能的層 items 留空，畫面上只顯示層名 */
  layers: SkillGroup[];
  /** 貫穿各層的能力，例如管理 */
  across: SkillGroup;
}

/** 研究所時的實驗室管理與計畫經驗 */
export interface LabRole {
  /** 一句話說明角色與做的事 */
  summary: string;
  /** 幾個關鍵數字，例如「3+ 產學合作計畫提案」 */
  stats: { value: string; label: string }[];
}

/** 助教／教學經驗 */
export interface Teaching {
  /** 一句話說明角色與工作內容 */
  summary: string;
  courses: { name: string; note?: string }[];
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
  /** 開場姓名下方的一行小字，講自己是什麼樣的人 */
  tagline: string;
  /** 開場後的一段話，捲動時會逐字亮起 */
  statement: string;
  /** 「規模」區塊的標題與大數字 */
  scaleTitle: string;
  highlights: Highlight[];
  experience: Experience[];
  education: Education[];
  skills: Skills;
  publications: Publication[];
  /** 顯示在學歷下方；留空就不顯示 */
  lab?: LabRole;
  /** 顯示在學歷下方；留空就不顯示 */
  teaching?: Teaching;
  /** 履歷頁的路徑（src/pages/resume.astro 由同一份資料產生），留空就不顯示履歷按鈕 */
  resume?: string;
  ui: {
    nav: { experience: string; education: string; skills: string; contact: string };
    experience: string;
    education: string;
    skills: string;
    skillsLead: string;
    publications: string;
    lab: string;
    teaching: string;
    /** 連到 Google Scholar 的連結文字 */
    allPublications: string;
    contact: string;
    /** 聯絡標題下的一句話；留空就不顯示 */
    contactLead: string;
    scrollHint: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
    resume: string;
    /** 履歷頁上方的按鈕 */
    printResume: string;
    backToSite: string;
    photoAlt: string;
    switchLanguage: string;
    toggleTheme: string;
    lastUpdated: string;
  };
}
