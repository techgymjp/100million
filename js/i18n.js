// 表示言語（15 言語）。文言は js/lang/<言語>.js にあり、このファイルより先に読み込む。
// 端末の言語で自動選択し、タイトル画面で切り替えられる。Web 版では URL の ?lang= でも選べる
const I18N = (() => {
  const dict = window.I18N_LANGS || {};
  // タイトル画面の切り替えに出す順番と、各言語での言語名
  const LANGS = [
    ['ja', '日本語'], ['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'],
    ['fr', 'Français'], ['it', 'Italiano'], ['ko', '한국어'], ['zh-TW', '繁體中文'], ['id', 'Bahasa Indonesia'],
    ['ru', 'Русский'], ['vi', 'Tiếng Việt'], ['tr', 'Türkçe'], ['th', 'ไทย'], ['ar', 'العربية'],
  ].filter(([code]) => dict[code]);
  const RTL = new Set(['ar']);

  // 端末の言語（例: pt-BR, zh-Hant-TW, in）を、用意している言語に合わせる。なければ英語
  function fromDevice() {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (const tag of list) {
      const lc = String(tag).toLowerCase();
      if (lc.startsWith('zh')) return 'zh-TW';
      let base = lc.split('-')[0];
      if (base === 'in') base = 'id';
      if (dict[base]) return base;
    }
    return 'en';
  }

  const STORE_KEY = '100million.lang';
  let saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* 保存不可 */ }
  let lang = dict[saved] ? saved : fromDevice();
  const fromUrl = new URLSearchParams(location.search).get('lang'); // web-only
  if (dict[fromUrl]) lang = fromUrl; // web-only
  const listeners = [];

  // t('best', { t: '1:23.45' }) → '自己ベスト：1:23.45'。その言語になければ英語、日本語の順に探す
  function t(key, vars) {
    let s = (dict[lang] || {})[key];
    if (s === undefined) s = (dict.en || {})[key];
    if (s === undefined) s = (dict.ja || {})[key];
    if (s === undefined) return key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)) : s;
  }

  // data-i18n（文字）/ data-i18n-html（タグを含む）/ data-i18n-href（リンク先）/
  // data-i18n-aria（aria-label）/ data-i18n-alt（代替テキスト）/ data-i18n-src（画像）の付いた要素を書き換える
  function apply(root) {
    const scope = root || document;
    if (!root) {
      document.documentElement.lang = lang;
      document.documentElement.dir = RTL.has(lang) ? 'rtl' : 'ltr';
      document.title = t('doc.title');
    }
    scope.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    scope.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    scope.querySelectorAll('[data-i18n-href]').forEach((el) => { el.href = t(el.dataset.i18nHref); });
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    scope.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    scope.querySelectorAll('[data-i18n-src]').forEach((el) => { el.src = t(el.dataset.i18nSrc); });
    scope.querySelectorAll('select[data-lang-select]').forEach((el) => { el.value = lang; });
  }

  function setLang(l) {
    if (!dict[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) { /* 保存不可 */ }
    apply();
    listeners.forEach((f) => f(l));
  }

  return {
    t, apply, setLang,
    languages: LANGS,
    get lang() { return lang; },
    onChange(f) { listeners.push(f); },
  };
})();
window.I18N = I18N;
