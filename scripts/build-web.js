// Web 版（Vercel）とアプリ（Android / iOS）に使う Web ファイルを www/ にコピーする。
// --app を付けるとアプリ用：Web 版だけの部分（ストアへのリンクなど。<!-- web-only --> と // web-only の印）を取り除く
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
for (const item of ['index.html', 'style.css', 'game.js', 'images', 'js', 'ogp.jpg']) {
  const src = path.join(root, item);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(out, item), { recursive: true });
}
// Google Play 用のビルドでは本番の広告を使う
const mode = process.env.ADMOB_MODE === 'production' ? 'production' : 'test';
fs.writeFileSync(path.join(out, 'js', 'ads-config.js'), `// ビルド時に生成\nwindow.AD_MODE = '${mode}';\n`);
// タイトル画面に出すバージョン（CI では VERSION_NAME / VERSION_CODE を使う）
const version = process.env.VERSION_CODE
  ? `v${process.env.VERSION_NAME || require('../package.json').version} (build ${process.env.VERSION_CODE})`
  : 'dev';
fs.writeFileSync(path.join(out, 'js', 'build-info.js'), `// ビルド時に生成\nwindow.APP_VERSION = '${version}';\n`);
// アプリでは表示しない部分を、隠すのではなく同梱するファイルから取り除く
const app = process.argv.includes('--app');
if (app) {
  const strip = (file, re) => {
    const p = path.join(out, file);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(re, ''));
  };
  strip('index.html', /[ \t]*<!-- web-only -->[\s\S]*?<!-- \/web-only -->\n?/g);
  strip('js/i18n.js', /^.*\/\/ web-only\n/gm);
  for (const f of fs.readdirSync(path.join(out, 'js', 'lang'))) strip(`js/lang/${f}`, /^.*\/\/ web-only\n/gm);
  strip('game.js', /^[ \t]*\/\/ web-only:start\n[\s\S]*?^[ \t]*\/\/ web-only:end\n/gm);
  fs.rmSync(path.join(out, 'images', 'badges'), { recursive: true, force: true });
  fs.rmSync(path.join(out, 'ogp.jpg'), { force: true });   // シェア用の画像は Web 版だけ
  // 取り除き忘れがあればビルドを止める（他社ストアへのリンクが残ると App Store の審査で問題になる）
  const langFiles = fs.readdirSync(path.join(out, 'js', 'lang')).map((f) => `js/lang/${f}`);
  for (const file of ['index.html', 'game.js', 'js/i18n.js', ...langFiles]) {
    const text = fs.readFileSync(path.join(out, file), 'utf8');
    const left = ['play.google.com', 'Google Play', 'web-only', 'x.com/intent', 'requestFullscreen', 'rotateHint', 'KeyF', 'URLSearchParams', '<kbd>']
      .filter((w) => text.includes(w));
    if (left.length) {
      console.error(`アプリ用の ${file} に Web 版だけの部分が残っている：${left.join(', ')}`);
      process.exit(1);
    }
  }
}
console.log(`built ${app ? 'app' : 'web'} assets into www/ (ads: ${mode}, version: ${version})`);
