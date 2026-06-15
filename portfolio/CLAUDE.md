# CLAUDE.md — ポートフォリオサイト 設計書

> **作業前に必ず確認すること**
> - デザイン仕様　→　`DESIGN.md`
> - セキュリティ・品質ルール　→　`RULES.md`

---

## プロジェクト概要

| 項目 | 内容 |
|---|---|
| 目的 | フリーランスWebデザイナーとして受託案件を獲得するためのポートフォリオサイト |
| 技術スタック | HTML5 / CSS3 / Vanilla JavaScript（静的サイト） |
| ホスティング | GitHub Pages / Netlify |
| フォーム | Formspree（バックエンドレス） |

---

## ディレクトリ構成

```
portfolio/
├── index.html
├── works/index.html
├── service/index.html
├── about/index.html
├── contact/index.html
├── 404.html
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   ├── main.js
│   └── config.js        # .gitignoreで除外
├── images/
│   ├── works/
│   └── profile/
├── .gitignore
├── CLAUDE.md            # 本ファイル（概要・構成）
├── DESIGN.md            # デザイン仕様
└── RULES.md             # セキュリティ・品質ルール
```

---

## ページ別仕様

### index.html（トップ）
- ヒーローセクション：キャッチコピー + CTAボタン
- サービス概要（3項目）
- 制作実績（Bento Gridで3件）
- お問い合わせCTA

### works/index.html（制作実績）
- 実績カード3件（画像・タイトル・概要・技術タグ）
- 実績なしの場合「サンプル制作」と明記

### service/index.html（サービス・料金）
- サービス内容・料金表（税込）
- 制作フロー（5ステップ）

### about/index.html（プロフィール）
- 自己紹介・スキルセット・使用ツール

### contact/index.html（お問い合わせ）
- Formspree使用・honeypot設置
- 入力項目：名前 / メール / 件名 / 内容
- 送信後：ページ内にサンクスメッセージ表示

### 404.html（エラーページ）
- 「ページが見つかりません」＋トップへ戻るボタン

---

## 作業指示

### 新規ファイル作成時
```
CLAUDE.md・DESIGN.md・RULES.mdの全仕様に従って作成してください。
```

### 修正・追加時
```
RULES.mdのセキュリティ要件と品質チェックリストを確認しながら修正してください。
```

### 最終チェック依頼時
```
RULES.mdの全チェック項目を確認し、問題があれば修正して再出力してください。
```
