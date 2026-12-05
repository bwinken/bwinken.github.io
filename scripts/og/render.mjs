// 把 scripts/og/og.html 截圖成 public/og.png（中文）與 public/og-en.png（英文），1200×630。需要 Playwright：node scripts/og/render.mjs
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

// 用 require 載入，全域安裝的 Playwright（NODE_PATH）也找得到
const { chromium } = createRequire(import.meta.url)('playwright');
const here = fileURLToPath(new URL('.', import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, file] of [['zh', 'og.png'], ['en', 'og-en.png']]) {
  await page.goto(`${pathToFileURL(`${here}og.html`).href}?lang=${lang}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(`../../public/${file}`, import.meta.url)) });
  console.log(`public/${file}`);
}
await browser.close();
