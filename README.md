# bwinken.github.io

個人求職網站，使用 [Astro](https://astro.build) 建置，部署在 GitHub Pages。

- 中文版：https://bwinken.github.io/
- 英文版：https://bwinken.github.io/en/

## 修改內容

所有文字都集中在 `src/data/`，一般情況下不需要動到元件：

| 檔案 | 內容 |
|---|---|
| `src/data/shared.ts` | 兩種語言共用：Email、大頭照、GitHub／LinkedIn／Google Scholar 連結（留空的連結不會顯示） |
| `src/data/zh.ts` | 中文內容：頁首、經歷、學歷、技能、論文 |
| `src/data/en.ts` | 英文內容（欄位與中文版相同） |

- **大頭照**：把圖片放到 `public/avatar.jpg`，再把 `shared.ts` 的 `avatar` 設為 `'/avatar.jpg'`；沒設定時不顯示。
- **履歷 PDF**：把檔案放到 `public/`（例如 `public/resume-zh.pdf`），再把 `zh.ts` / `en.ts` 的 `resume` 設為 `'/resume-zh.pdf'`。設定後頁首會多出「履歷／CV」按鈕。
- **經歷**（`experience`）：`roles` 是同一家公司裡的職位（新的在前），`points` 是條列重點。
- **論文**：填進 `publications` 陣列；空的時候整個「論文」區塊不會顯示。
- **保密**：不寫公司內部使用的具體產品或架構名稱，以「資料中台」「混合雲」等通稱描述。

## 設計框架

Google 風格（Material Design 3 的字體、色彩與元件），但版面以文字為主，像一份正式履歷：

- Google Sans（自架，OFL 授權）＋中文系統黑體；Google 藍為主色，淺色／深色兩組
- 不用卡片牆、數字看板、裝飾圖示；圖示只用在按鈕上
- 由上而下：頁首（姓名、職稱、簡介、按鈕）→ 經歷 → 學歷 → 技能 → 論文 → 聯絡
- 互動（`src/scripts/ui.ts`）：頂部導覽列跟著捲動位置亮起、深淺色切換（會記住）、複製 Email 提示、按鈕水波紋
- 使用者開啟「減少動態效果」時，動畫一律關閉；列印時隱藏導覽列與按鈕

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
