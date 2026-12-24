# oki-port-muse

Museが作ったアプリの起動場所（ランチャー）です。Claude版 oki-port とは別アプリで、別ポートで動きます。

- 公開サイト（GitHub Pages）の代わりに、ローカルでは **http://127.0.0.1:8300/** で開きます
- ビルド不要、依存関係なしの静的サイトです
- アプリを足すときの編集は `apps.json` のみです

## 載っているアプリ

### Museが作ったアプリ（先頭に表示）
| アプリ | URL | ポート |
|---|---|---|
| 画像生成AI（image-gen-2D-muse） | https://my-pc.tail9c6e4e.ts.net:8442/ | 8101 |
| 動画生成AI（image-gen-video-muse） | https://my-pc.tail9c6e4e.ts.net:8445/ | 8201 |
| 起動場所（oki-port-muse 自身） | https://my-pc.tail9c6e4e.ts.net:8444/ | 8300 |
| okitube-DL（yt-dl-muse） | https://my-pc.tail9c6e4e.ts.net:8447/ | 8401 |

okitube-DLはtailnet内のみ（Funnel 443/8443/10000は不使用）。

### 元の一覧（Claude版と同じ10個）
TODO、天気、電卓、タイマー、QRコード、レシピ、カレンダー、メモ、音楽（8790）、音楽2（8765）

## 機能
- 検索（名前・説明・URL）
- 並べ替え：おすすめ順／名前順／新しい順
- お気に入り・非表示（ブラウザに保存。キーは `oki-port-muse:` で始まるので、Claude版 `oki-port:` とはかぶりません）
- 公開／非公開バッジ、「Muse製」バッジ
- アイコンが無いアプリは自動でアイコンを作ります（`js/icons.js`）

## サーバーの状態と、起動・停止
自宅PCの管理プログラム（server-manager）につなぐと、サーバーが要るアプリに状態のランプ（緑＝起動中、黄＝起動している途中、赤＝停止中、灰＝状態不明）と「起動」「停止」のボタンが出ます。止まっているアプリを開くと、起動してから開きます。

- 最初に1回、「⚙ 設定」で管理プログラムのアドレス（`https://パソコン名.ts.net:8490` の形）を入れて「保存してつなぐ」を押します。このブラウザにだけ保存されます。Claude版 oki-port と同じブラウザで開く場合は、そちらで入れたアドレスがそのまま使われます（キー `oki-port:manager` を共用）
- Tailscale がオンの端末だけで使えます。公開サイト（GitHub Pages）で開いてください。`http://127.0.0.1:8300/` からは、管理プログラムが受け付けないので状態は出ません
- 操作できるのは、管理プログラムの `config.json` に登録したアプリだけです。`apps.json` の `server` に、登録した `id` を書きます
- `js/server.js` と `js/panel.js` は、Claude版 oki-port と同じ部品です

## 自宅PCでの使い方
1. このフォルダを `C:\Server\oki-port-muse\` に置きます（リポジトリ名も `oki-port-muse` を想定）。
2. まずポート 8300 が空いているか確認します（`port-map.md` を見てください）。
3. `起動.bat` をダブルクリックします。黒い画面が出ます。
4. ブラウザで `http://127.0.0.1:8300/` を開きます。
5. 止めるときは黒い画面を閉じるか、Ctrl+C を押します。

注意：`index.html` をダブルクリックして `file://` で直接開くと、`apps.json` が読めず一覧が出ません。必ず `起動.bat`（HTTP）で開いてください。

## ファイル
- `index.html` — 画面
- `css/style.css` — デザイン（Muse版は濃い緑系。Claude版とは別の配色です）
- `js/app.js` — 一覧・検索・並べ替え・お気に入り・非表示
- `js/icons.js` — アイコン自動生成
- `apps.json` — アプリ一覧のデータ
- `manifest.webmanifest` — PWA 用（`id: /oki-port-muse`）
- `icons/launcher.svg` — ロゴ
- `.nojekyll` — GitHub Pages 用
- `port-map.md` — ポート一覧と衝突チェック方法

## GitHub Pages に置く場合
このフォルダを `oki-port-muse` リポジトリの main に置けば、公開サイトは `https://qoootonic.github.io/oki-port-muse/` になります。その場合も、ローカルの Muse製アプリ（8101 / 8200）は、TailscaleのHTTPS（https://my-pc.tail9c6e4e.ts.net:8442/）でも開けます。
