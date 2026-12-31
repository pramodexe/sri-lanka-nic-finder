// Runs before the page is drawn, so the saved theme and language do not flash.
// Without a saved choice the page is light and in English.
(() => {
  const root = document.documentElement, saved = {};
  try { saved.theme = localStorage.getItem('theme'); saved.lang = localStorage.getItem('lang'); } catch {}
  root.dataset.theme = saved.theme === 'dark' ? 'dark' : 'light';
  if (saved.lang === 'si') { root.lang = 'si'; root.classList.add('wait'); }
})();
