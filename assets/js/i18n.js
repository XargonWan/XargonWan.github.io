(() => {
 const supported = ['en','it','jp'];
 const normalize = value => { const code = String(value || '').toLowerCase().split('-')[0]; return code === 'ja' ? 'jp' : code; };
 let saved; try { saved = localStorage.getItem('portfolio-language'); } catch (_) {}
 const detected = (navigator.languages || [navigator.language]).map(normalize).find(x => supported.includes(x));
 function apply(lang, persist = false) {
  if (!supported.includes(lang)) lang = 'en';
  document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = el.dataset[lang] || el.dataset.en || el.textContent; });
  document.querySelectorAll('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  if (persist) try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
 }
 document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => apply(btn.dataset.lang, true)));
 apply(supported.includes(saved) ? saved : detected || 'en');
})();
