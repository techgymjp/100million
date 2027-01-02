# 1億円

1万円札を1万枚めくって、1億円を数えきるまでのタイムを競うゲームです（Web / Android / iOS）。

## 遊び方

- 「スタート」を押し、お札をタップ / クリック、または `Space` `Enter` `F` `J` キーで1枚めくる
- 最初の1枚をめくった瞬間にタイマーがスタートし、10,000枚（1億円）めくり終えた時点でゴール
- 100枚（100万円）ごとに帯封が1束埋まり、「ガシャーン」と鳴る
- キーの押しっぱなし（オートリピート）は無効
- 別のアプリやタブに切り替えると自動で一時停止（タイマーも止まる）
- `Esc` でタイトルに戻る
- 自己ベストは端末（localStorage）に保存されます
- 15 言語に対応：日本語・英語・スペイン語・ポルトガル語・ドイツ語・フランス語・イタリア語・韓国語・中国語（繁体字）・インドネシア語・ロシア語・ベトナム語・トルコ語・タイ語・アラビア語（右から左の表示）。端末の言語で自動選択し、タイトル画面で切り替えられる。Web 版では URL の `?lang=de` などでも選べる

## 各国のお札

言語ごとに、その国でいちばん高い紙幣を 1 万枚めくる（`js/currency.js`）。ゲームのタイトルとアプリ名は「1 万枚分の金額」。

| 言語 | 紙幣 | 1 万枚の金額（タイトル） | 画像 |
| --- | --- | --- | --- |
| 日本語 | 1万円 | 1億円 | `images/10000yen.jpg` |
| 英語 | 100 米ドル | 1 Million Dollars | `images/notes/usd-100.jpg` |
| スペイン語 | 1,000 メキシコ・ペソ | 10 millones de pesos | `images/notes/mxn-1000.jpg` |
| ポルトガル語 | 200 ブラジル・レアル | 2 milhões de reais | `images/notes/brl-200.jpg` |
| ドイツ語・フランス語・イタリア語 | 200 ユーロ | 2 Millionen Euro など | `images/notes/eur-200.jpg` |
| 韓国語 | 5 万ウォン | 5억 원 | `images/notes/krw-50000.jpg` |
| 中国語（繁体字） | 2,000 新台湾ドル | 兩千萬元 | `images/notes/twd-2000.jpg` |
| インドネシア語 | 10 万ルピア | 1 Miliar Rupiah | `images/notes/idr-100000.jpg` |
| ロシア語 | 5,000 ルーブル | 50 миллионов рублей | `images/notes/rub-5000.jpg` |
| ベトナム語 | 50 万ドン | 5 tỷ đồng | `images/notes/vnd-500000.jpg` |
| トルコ語 | 200 リラ | 2 Milyon Lira | `images/notes/try-200.jpg` |
| タイ語 | 1,000 バーツ | สิบล้านบาท | `images/notes/thb-1000.jpg` |
| アラビア語 | 1,000 UAE ディルハム | عشرة ملايين درهم | `images/notes/aed-1000.jpg` |

200 ユーロ札は欧州中央銀行（ECB）の公式見本画像（https://www.ecb.europa.eu/euro/banknotes/images/html/index.en.html 、72dpi・「Specimen」入り。ECB の複製ルール Decision ECB/2013/10 に従い、加工せずに使う）。

`images/notes/` のうちまだ届いていないものは、実物の紙幣の画像を受け取るまでの仮の絵（通貨と額面だけ。PLACEHOLDER と書いてある）。同じファイル名で差し替えればよい（JPEG、表面、横長、幅 1200px 前後。縦横比は画像のとおりに表示する）。画面では「見本」の印を重ねる。

## Web 版

ビルド不要の静的サイトです。`index.html` をブラウザで開けば遊べます。
**公開先（GitHub Pages）**：https://techgymjp.github.io/100million/
`.github/workflows/pages.yml` が既定ブランチへの push ごとに `npm run build` を実行し、`www/` を GitHub Pages に公開します。
結果画面のシェア（X / LINE / Facebook / コピー、アプリの共有メニュー）はこの URL を共有し、共有文には全言語で `#techgym` を付けます。

以前の公開先の Vercel（`vercel.json`）は残しています。Google Play・AdMob に登録した URL（app-ads.txt など）が指している場合があるため、Vercel のプロジェクトは消さないこと。

アプリ（Android / iOS）は `npm run build:app` で `www/` を作ります。Web 版だけの部分（Google Play のバッジと商標表記、キーボード操作とその説明、X / LINE / Facebook / コピーのシェアボタン、横向きのすすめと全画面化。`index.html` の `<!-- web-only -->` 〜 `<!-- /web-only -->`、`game.js` の `// web-only:start` 〜 `// web-only:end`、`js/i18n.js` の `// web-only` の行）は、アプリに同梱するファイルから取り除きます（CSS で隠すだけにしない。App Store の審査で「隠された機能」とみなされないようにするため）。アプリだけに出す部分には `app-only` のクラスを付ける。

## Android 版

**Google Play で公開中**：https://play.google.com/store/apps/details?id=jp.techgym.ichiokuen
Web 版のタイトル画面と結果画面に、Google Play のバッジ（`images/badges/`、Google 公式の画像）を表示しています（アプリ版では表示しない）。

[Capacitor](https://capacitorjs.com/) でゲームのファイルをアプリに同梱しています（オフラインで遊べます）。

- パッケージ名：`jp.techgym.ichiokuen`
- アプリ名：端末の言語ごとに `android/app/src/main/res/values-<言語>/strings.xml`（日本語「1億円」、英語・その他「100 Million Yen」など）
- 画面の向き：横画面（`sensorLandscape`）。システムバーを隠した全画面で、プレイ中は画面が消えない
- 戻るボタン：プレイ中は一時停止（一時停止中は再開）、タイトルや結果画面ではアプリを終了
- シェア：Android の共有メニュー
- 広告（AdMob）
  - バナー：タイトル画面と結果画面の下端だけ（プレイ中・一時停止中は出さない）
  - インタースティシャル：1 回遊び終えた結果画面から「もう一度」「タイトルへ」で離れるときだけ。前の全画面広告（リワードを含む）から 3 分たっていなければ出さない。一時停止の再開・中断では出さない
  - 2027-01 に AdMob から「パブリッシャーのコンテンツよりも広告や有料の宣伝用素材の方が多い」と警告を受け、上のとおり減らした（以前は一時停止の再開・タイトルに戻るたびに毎回インタースティシャル、一時停止中もバナー）
  - リワード：最後まで見ると、次の 1 回を「金のお札」で遊べる（見た目だけで、タイムには影響しない）
- 起動時に Google の同意確認（UMP）を実行し、必要な地域ではタイトル画面に「広告の設定」を表示

### ビルド

GitHub Actions（`.github/workflows/android.yml`）でビルドします。

1. `npm ci` → `npm run build` → `npx cap sync android` → `./gradlew assembleDebug`
2. 既定ブランチのビルドは、Release `android-latest` の `ichiokuen.apk` を差し替える（動作確認用。デバッグ署名・テスト広告）
3. GitHub Secrets に署名鍵が登録されていれば、本番広告で署名付き AAB（Google Play 用）を作り、Artifact に上げる

動作確認用 APK：`https://github.com/techgymjp/100million/releases/latest/download/ichiokuen.apk`（`docs/apk-qr.png` の QR コード）。リリース画面 `https://github.com/techgymjp/100million/releases/latest` の QR コードは `docs/release-qr.png`

手元でビルドする場合（Android Studio が必要）：

```sh
npm install
npm run android:sync
npm run android:open
```

### 本番公開の前に設定するもの

- AdMob のアプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id`、広告ユニット ID は `js/ads.js` の `UNITS.production` に設定済み（動作確認用 APK は Google 公式のテスト広告）
- GitHub Secrets：`ANDROID_KEYSTORE_BASE64` `ANDROID_KEYSTORE_PASSWORD` `ANDROID_KEY_ALIAS` `ANDROID_KEY_PASSWORD`

## iOS 版

Android 版と同じ Capacitor のプロジェクトに `ios/` を足しています。Mac での作業手順は `docs/IOS_BUILD.md` にあります。

- Bundle ID：`jp.techgym.ichiokuen`（Android と同じ）／ Team ID `GNM3VTX9YG`
- iPhone 専用・横画面固定。ホーム画面の名前は日本語の端末で「1億円」、それ以外で「100 Million Yen」
- 広告：AdMob の iOS 用アプリと広告ユニット（`ios/App/App/Info.plist` の `GADApplicationIdentifier`、`js/ads.js` の `UNITS.ios`。設定済み）。起動時に App Tracking Transparency の確認を行う
- `npm run ios:sync`（テスト広告）／ `npm run ios:release`（本番広告。App Store 用）／ `npm run ios:open`
- GitHub Actions（`.github/workflows/ios.yml`）で、push のたびに署名なしでシミュレーター向けにビルドできるかを確認する
- App Store 用の画像と文章は `docs/store/ios/`

## ファイル構成

```
index.html             画面構成
style.css              スタイル・めくりアニメーション・横向きレイアウト
game.js                ゲームロジック（タイマー、カウント、効果音、記録保存、一時停止、アプリ連携）
js/i18n.js             表示言語の選択と切り替え
js/lang/<言語>.js      各言語の文言（15 言語）
images/10000yen.jpg    1万円札の画像
js/ads.js              AdMob 広告（Android アプリのときだけ動く）
js/ads-config.js       広告のモード（ビルド時に生成）
js/build-info.js       バージョン表示（ビルド時に生成）
scripts/build-web.js   Web ファイルを www/ にコピー
capacitor.config.json  Capacitor の設定
android/               Android プロジェクト
ios/                   iOS プロジェクト
assets/                アイコン・起動画面の元画像
```

※ 画面上のお札には「見本」の表示を重ねています。

## ライセンス

All rights reserved. 著作権はテックジム株式会社に帰属します。無断での複製・改変・再配布、Web サイトやアプリとしての公開を禁止します。ただし、テックジムの受講生が学習目的で複製・改変することは許可します（商用利用は不可。詳しくは `LICENSE`）。
お札のデザイン（`images/10000yen.jpg`）は日本銀行券のもので、上記の著作権の対象ではありません。
