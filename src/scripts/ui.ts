/**
 * 頁面上所有的互動效果：
 * - 按鈕水波紋（ripple）
 * - 深色／淺色模式切換（記在 localStorage）
 * - 複製 Email ＋ 底部提示
 * - 捲動時卡片淡入、關鍵數字跳動
 * - 導覽列：捲動後加底色，分頁跟著目前區塊亮起
 * 使用者設定「減少動態效果」時，動畫都會略過。
 */
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 水波紋 ---------- */
document.addEventListener('pointerdown', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('.interactive');
  if (!el || reduceMotion) return;
  const rect = el.getBoundingClientRect();
  const size = Math.hypot(rect.width, rect.height) * 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
  el.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
});

/* ---------- 深色／淺色模式 ---------- */
document.querySelectorAll('[data-theme-toggle]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }),
);

/* ---------- 語言切換：手動切換過就記住，首頁不再自動導向 ---------- */
document.querySelectorAll<HTMLElement>('[data-lang-switch]').forEach((a) =>
  a.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', a.dataset.langSwitch ?? '');
    } catch {}
  }),
);

/* ---------- 複製 Email ＋ snackbar ---------- */
const snackbar = document.querySelector<HTMLElement>('[data-snackbar]');
let snackTimer: number | undefined;
function toast(message: string) {
  if (!snackbar) return;
  snackbar.textContent = message;
  snackbar.classList.add('show');
  window.clearTimeout(snackTimer);
  snackTimer = window.setTimeout(() => snackbar.classList.remove('show'), 2600);
}
document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((btn) =>
  btn.addEventListener('click', async () => {
    const address = `${btn.dataset.emailUser}@${btn.dataset.emailDomain}`;
    try {
      await navigator.clipboard.writeText(address);
      toast(btn.dataset.copied ?? address);
    } catch {
      location.href = `mailto:${address}`;
    }
  }),
);

/* ---------- 捲動時淡入 ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { rootMargin: '0px 0px -6% 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- 數字跳動 ---------- */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.countTo);
  if (reduceMotion || !Number.isFinite(target)) return;
  const duration = 1200;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
}
const countObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        countUp(entry.target as HTMLElement);
        countObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.6 },
);
document.querySelectorAll('[data-count-to]').forEach((el) => countObserver.observe(el));

/* ---------- 導覽列 ---------- */
const topbar = document.querySelector<HTMLElement>('[data-topbar]');
const tabs = [...document.querySelectorAll<HTMLAnchorElement>('[data-tab]')];
const sections = tabs
  .map((t) => document.getElementById(t.dataset.tab ?? ''))
  .filter((s): s is HTMLElement => s !== null);

function updateNav() {
  topbar?.toggleAttribute('data-scrolled', window.scrollY > 8);
  const line = window.scrollY + (topbar?.offsetHeight ?? 0) + window.innerHeight * 0.3;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = '';
  for (const s of sections) if (s.offsetTop <= line) current = s.id;
  if (atBottom && sections.length) current = sections[sections.length - 1].id;
  for (const t of tabs) t.setAttribute('aria-current', String(t.dataset.tab === current));
}
let navQueued = false;
window.addEventListener(
  'scroll',
  () => {
    if (navQueued) return;
    navQueued = true;
    requestAnimationFrame(() => {
      navQueued = false;
      updateNav();
    });
  },
  { passive: true },
);
updateNav();
