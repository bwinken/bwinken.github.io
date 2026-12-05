# bwinken.github.io

個人求職網站，使用 [Astro](https://astro.build) 建置，部署在 GitHub Pages。

- 中文版：https://bwinken.github.io/
- 英文版：https://bwinken.github.io/en/

## 修改內容

所有文字都集中在 `src/data/`，一般情況下不需要動到元件：

| 檔案 | 內容 |
|---|---|
| `src/data/shared.ts` | 兩種語言共用：Email、大頭照、GitHub／LinkedIn／Google Scholar 連結（留空的連結不會顯示） |
| `src/data/zh.ts` | 中文內容：開場、介紹段落、規模數字、經歷、技能、學歷、論文 |
| `src/data/en.ts` | 英文內容（欄位與中文版相同） |

- **大頭照**：把圖片放到 `public/avatar.jpg`，再把 `shared.ts` 的 `avatar` 設為 `'/avatar.jpg'`；設定後會出現在開場姓名上方。
- **履歷 PDF**：把檔案放到 `public/`（例如 `public/resume-zh.pdf`），再把 `zh.ts` / `en.ts` 的 `resume` 設為 `'/resume-zh.pdf'`。設定後開場會多出「履歷／CV」按鈕。
- **介紹段落**（`statement`）：開場後那段捲動時逐字亮起的文字；中文逐字、英文逐詞。
- **規模**（`scaleTitle`、`highlights`）：大數字區塊，建議維持四個。
- **經歷**（`experience`）：`roles` 是同一家公司裡的職位（新的在前），`groups` 是分組的條列重點（例如「團隊」「平台與流程」），每組有 `title` 和 `points`；用 `**兩個星號**` 包住的文字會加粗。
- **論文**：填進 `publications` 陣列，會以「代表論文」顯示在學歷下方，右上角連到 Google Scholar；空的時候不顯示。
- **保密**：不寫公司內部使用的具體產品或架構名稱，以「資料中台」「混合雲」等通稱描述。

## 設計框架

Google 的字體與色彩（Google Sans、Material 3 色票），搭配類似 Apple 產品頁的捲動敘事：

- 開場滿版只放姓名與職稱，往下捲動時縮小淡出
- 介紹段落固定在畫面中央，隨捲動逐字由淺變深
- 規模數字、經歷重點、學歷、技能都是捲動到才浮現；經歷在寬螢幕時左欄固定、右欄逐條出現
- 技能依黃仁勳的「AI 五層蛋糕」（應用、模型、基礎設施、晶片、能源）盤點，在 `skills.layers` 裡由上到下排列；沒有的層 `items` 留空就只顯示層名
- 履歷頁 `/resume/`、`/en/resume/`（`src/components/Resume.astro`）用同一份資料產生一頁 A4，按「列印／存成 PDF」即可下載；開場和聯絡區的「履歷」按鈕連到這裡
- 分享縮圖（og:image）：`public/og.png`（中文）、`public/og-en.png`（英文），原稿在 `scripts/og/og.html`，改完執行 `node scripts/og/render.mjs` 重新產生
- 區塊滿版、大標題，用淺灰底交錯區隔；不用卡片牆與裝飾圖示
- 頂部列捲動後變成半透明毛玻璃，分頁跟著目前區塊亮起；深淺色可切換並記住
- 互動邏輯都在 `src/scripts/ui.ts`；使用者開啟「減少動態效果」時，所有動畫關閉、內容直接顯示；列印時是一般的直式版面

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
- 深色模式：預設跟隨系統，可手動切換。
- SEO：自動產生 `sitemap`、`hreflang`、Open Graph 標籤。
- Email 防爬蟲：Email 不直接寫在 HTML 裡，而是在瀏覽器端組出來。
- 列印友善：列印網頁時會隱藏語言切換連結。
