/**
 * 頁面上所有的互動效果：
 * - 按鈕水波紋（ripple）
 * - 深色／淺色模式切換（記在 localStorage）
 * - 複製 Email ＋ 底部提示
 * - 導覽列：捲動後加底色，分頁跟著目前區塊亮起
 * - 捲動敘事：開場縮小淡出、介紹文字逐字亮起、經歷時間軸跟著捲動填色、各區塊捲到才浮現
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

/* ---------- 捲動到才浮現 ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* 技能的五層蛋糕：大半進入畫面後才一層層疊起來 */
const stackObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        stackObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.3 },
);
document.querySelectorAll('[data-stack]').forEach((el) => stackObserver.observe(el));

/* ---------- 開場：捲動時縮小淡出 ---------- */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const heroCue = document.querySelector<HTMLElement>('[data-hero-cue]');
function updateHero() {
  if (!hero || reduceMotion) return;
  const p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.7), 0), 1);
  hero.style.opacity = String(1 - p);
  hero.style.transform = `translateY(${p * -40}px) scale(${1 - p * 0.08})`;
  if (heroCue) heroCue.style.opacity = String(Math.max(1 - p * 3, 0));
}

/* ---------- 介紹文字：依捲動進度逐字亮起 ---------- */
const statement = document.querySelector<HTMLElement>('[data-statement]');
const statementChars = statement ? [...statement.querySelectorAll<HTMLElement>('span')] : [];
let litCount = -1;
function updateStatement() {
  if (!statement || !statementChars.length) return;
  if (reduceMotion) {
    if (litCount !== statementChars.length) statementChars.forEach((c) => c.classList.add('on'));
    litCount = statementChars.length;
    return;
  }
  const rect = statement.getBoundingClientRect();
  const travel = rect.height - window.innerHeight;
  // 文字開始固定後才計算；最後保留一點距離讓整段停在全亮
  const p = Math.min(Math.max(-rect.top / (travel * 0.8), 0), 1);
  const count = Math.round(p * statementChars.length);
  if (count === litCount) return;
  statementChars.forEach((c, i) => c.classList.toggle('on', i < count));
  litCount = count;
}

/* ---------- 經歷時間軸：線隨捲動填色，經過的圓點和重點逐一亮起 ---------- */
const timeline = document.querySelector<HTMLElement>('[data-timeline]');
// 圓點和每一條重點
const timelineItems = timeline ? [...timeline.querySelectorAll<HTMLElement>('.dot, .points li')] : [];
function updateTimeline() {
  if (!timeline) return;
  const rect = timeline.getBoundingClientRect();
  // 畫面高度 60% 的位置當作「目前讀到這裡」
  const line = window.innerHeight * 0.6;
  const fill = reduceMotion ? rect.height : Math.min(Math.max(line - rect.top, 0), rect.height);
  timeline.style.setProperty('--fill', `${fill}px`);
  for (const item of timelineItems) {
    const r = item.getBoundingClientRect();
    item.classList.toggle('lit', reduceMotion || r.top + Math.min(r.height / 2, 16) < line);
  }
}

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
      updateHero();
      updateStatement();
      updateTimeline();
    });
  },
  { passive: true },
);
updateNav();
updateHero();
updateStatement();
updateTimeline();
window.addEventListener('resize', updateTimeline, { passive: true });
