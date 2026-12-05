# bwinken.github.io

個人求職網站，使用 [Astro](https://astro.build) 建置，部署在 GitHub Pages。

- 中文版：https://bwinken.github.io/
- 英文版：https://bwinken.github.io/en/

## 修改內容

所有文字都集中在 `src/data/`，一般情況下不需要動到元件：

| 檔案 | 內容 |
|---|---|
| `src/data/shared.ts` | 兩種語言共用：Email、大頭照、GitHub／LinkedIn／Google Scholar 連結（留空的連結不會顯示） |
| `src/data/zh.ts` | 中文內容：頁首、關鍵數字、主要工作、經歷、學歷、技能、論文 |
| `src/data/en.ts` | 英文內容（欄位與中文版相同） |

- **大頭照**：把圖片放到 `public/avatar.jpg`，再把 `shared.ts` 的 `avatar` 設為 `'/avatar.jpg'`；沒設定時不顯示。
- **履歷 PDF**：把檔案放到 `public/`（例如 `public/resume-zh.pdf`），再把 `zh.ts` / `en.ts` 的 `resume` 設為 `'/resume-zh.pdf'`。設定後連結列會多出「履歷／CV」連結。
- **關鍵數字**（`stats`）：頁首下方的四格數字，建議維持四個。
- **主要工作**（`work`）：依時間順序排列，會自動編號 01、02…；`result` 會以強調色標出成果。
- **經歷**（`experience`）：同一家公司有多個職位時，`roles` 由新到舊排列，頁面上會用細線串起來呈現升遷。
- **論文**：填進 `publications` 陣列；空的時候整個「論文」區塊不會顯示。
- **保密**：不寫公司內部使用的具體產品或架構名稱，以「資料中台」「混合雲」等通稱描述。

## 設計框架

採用「專業履歷頁」風格，規則寫在 `src/styles/global.css` 開頭：

- 單欄、最大寬度 880px；寬螢幕時每個區塊左邊是區塊名稱、右邊是內容
- 不用卡片、陰影、漸層；區塊之間用細線分開，只有一個強調色（深藍）
- 由上而下：姓名與職稱 → 自我介紹 → 關鍵數字 → 主要工作 → 經歷 → 學歷 → 技能 → 論文 → 聯絡
- 字體：英文 Lato（自架，不連外部字型服務）、中文用系統黑體
- 字級只用 13 / 15 / 16 / 18 / 22 / 34；顏色都用 CSS 變數，深色模式跟隨系統
- 列印時是黑白履歷

## 本機開發

需要 Node.js 22 以上。

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # 輸出到 dist/
npm run preview   # 預覽 build 結果
```

## 部署

`.github/workflows/deploy.yml` 會在每次 push 到 `main` 時自動 build 並部署。

第一次使用時要開啟一次：repo **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。

## 功能

- 中英雙語：首頁 `/` 是中文、`/en/` 是英文。第一次造訪且瀏覽器語言不是中文時，會自動導向英文版；使用者手動切換過語言後就不會再自動導向。
- 深色模式：跟隨系統設定。
- SEO：自動產生 `sitemap`、`hreflang`、Open Graph 標籤。
- Email 防爬蟲：Email 不直接寫在 HTML 裡，而是在瀏覽器端組出來。
- 列印友善：列印網頁時會隱藏語言切換連結。
