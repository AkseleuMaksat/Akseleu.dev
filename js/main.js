// ===== Курсор-прожектор (фишка из Old Spice) =====
const spotlight = document.querySelector('.spotlight');
const fine = window.matchMedia('(pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (spotlight && fine && !reduced) {
  let raf = null;
  window.addEventListener('mousemove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      spotlight.style.setProperty('--mx', e.clientX + 'px');
      spotlight.style.setProperty('--my', e.clientY + 'px');
      raf = null;
    });
  }, { passive: true });
}

// ===== Появление секций при скролле =====
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

// ===== Шапка при скролле =====
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// ===== Аналитика: воронка «визит → интерес → контакт» =====
// Кастомные события Vercel Web Analytics. Если va не загрузился (локально / реклама-блокер) — тихо no-op.
function track(name, data) {
  try {
    if (typeof window.va === 'function') window.va('event', data ? { name, data } : { name });
  } catch (e) { /* аналитика не должна ломать страницу */ }
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('a, button');
  if (!el) return;
  const href = el.getAttribute('href') || '';

  if (href.startsWith('mailto:')) {
    track('contact_click', { channel: 'email' });
  } else if (href.includes('t.me/')) {
    track('contact_click', { channel: 'telegram' });
  } else if (href.includes('wa.me') || href.includes('api.whatsapp')) {
    track('contact_click', { channel: 'whatsapp' });
  } else if (href.includes('instagram.com')) {
    track('contact_click', { channel: 'instagram' });
  } else if (el.classList.contains('lang__btn')) {
    track('lang_switch', { lang: el.dataset.lang || '' });
  } else if (el.matches('.card[href^="http"]')) {
    const title = el.querySelector('.card__title')?.textContent?.trim() || 'unknown';
    track('project_open', { project: title });
  }
}, { passive: true });

// Глубина скролла — сигнал вовлечённости (50% и 90% один раз за сессию)
(() => {
  const fired = new Set();
  const marks = [50, 90];
  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
    for (const m of marks) {
      if (scrolled >= m && !fired.has(m)) {
        fired.add(m);
        track('scroll_depth', { percent: m });
      }
    }
  }, { passive: true });
})();
