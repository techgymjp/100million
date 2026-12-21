// 言語ごとのお金（その国でいちばん高い紙幣）。1 万枚めくると「紙幣の額面 × 10,000」になる。
// 紙幣の画像は images/notes/ に置く（日本円だけは images/10000yen.jpg）。画像の縦横比はそのまま使う
const Currency = (() => {
  const LIST = {
    ja: { code: 'JPY', note: 10000, locale: 'ja-JP', img: 'images/10000yen.jpg' },
    en: { code: 'USD', note: 100, locale: 'en-US', img: 'images/notes/usd-100.jpg' },
    es: { code: 'MXN', note: 1000, locale: 'es-MX', img: 'images/notes/mxn-1000.jpg' },
    pt: { code: 'BRL', note: 200, locale: 'pt-BR', img: 'images/notes/brl-200.jpg' },
    de: { code: 'EUR', note: 200, locale: 'de-DE', img: 'images/notes/eur-200.jpg' },
    fr: { code: 'EUR', note: 200, locale: 'fr-FR', img: 'images/notes/eur-200.jpg' },
    it: { code: 'EUR', note: 200, locale: 'it-IT', img: 'images/notes/eur-200.jpg' },
    ko: { code: 'KRW', note: 50000, locale: 'ko-KR', img: 'images/notes/krw-50000.jpg' },
    'zh-TW': { code: 'TWD', note: 2000, locale: 'zh-TW', img: 'images/notes/twd-2000.jpg' },
    id: { code: 'IDR', note: 100000, locale: 'id-ID', img: 'images/notes/idr-100000.jpg' },
    ru: { code: 'RUB', note: 5000, locale: 'ru-RU', img: 'images/notes/rub-5000.jpg' },
    vi: { code: 'VND', note: 500000, locale: 'vi-VN', img: 'images/notes/vnd-500000.jpg' },
    tr: { code: 'TRY', note: 200, locale: 'tr-TR', img: 'images/notes/try-200.jpg' },
    th: { code: 'THB', note: 1000, locale: 'th-TH', img: 'images/notes/thb-1000.jpg' },
    ar: { code: 'AED', note: 1000, locale: 'ar-AE-u-nu-latn', img: 'images/notes/aed-1000.jpg' },
  };
  const current = () => LIST[window.I18N ? I18N.lang : 'ja'] || LIST.en;

  // 金額の表示（例: ¥10,000 / $1,000,000 / 2.000.000 €）。小数は出さない
  function format(n) {
    const c = current();
    if (c.code === 'JPY') return '¥' + n.toLocaleString('ja-JP');
    if (c.code === 'TWD') return 'NT$' + n.toLocaleString('zh-TW');
    return new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
  }

  // 積まれたお札の画像を、いまの言語の紙幣にする（めくって飛ぶお札はこれを複製する）
  function applyNote() {
    const img = document.querySelector('#topBill img');
    if (!img) return;
    const src = current().img;
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    const setRatio = () => {
      if (img.naturalWidth) document.documentElement.style.setProperty('--bill-ratio', String(img.naturalWidth / img.naturalHeight));
    };
    if (img.complete) setRatio(); else img.addEventListener('load', setRatio, { once: true });
  }

  return {
    get note() { return current().note; },
    get code() { return current().code; },
    format,
    applyNote,
  };
})();
window.Currency = Currency;
