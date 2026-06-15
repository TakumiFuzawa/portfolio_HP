# RULES.md — セキュリティ・品質・チェックリスト

> ⚠️ コード生成・修正のたびに本ファイルの全項目を確認すること

---

## 1. コーディング規約

- CSS クラスは **BEM 記法**（`block__element--modifier`）
- JS は **Vanilla JS のみ**（フレームワーク・jQuery 不使用）
- **セマンティック HTML** を使用（`header` / `main` / `section` / `article` / `footer`）
- CSS は `<head>` 内、JS は `</body>` 直前（または `defer` 属性付き）に配置
- 非同期処理は `async/await` で統一（`.then()` チェーンは使わない）
- `console.log` は本番コードに残さない
- `innerHTML` への直接代入は禁止（XSS 対策）
- インラインスタイル（`style` 属性）は原則禁止

---

## 2. セキュリティ要件

### 2-1. CSP（Content Security Policy）
全 HTML ファイルの `<head>` に必須設定：
```html
<meta http-equiv="Content-Security-Policy"
  content="
    default-src 'self';
    script-src 'self';
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    font-src https://fonts.gstatic.com;
    img-src 'self' data:;
    form-action https://formspree.io;
    connect-src https://formspree.io;
  ">
```

### 2-2. XSS 対策
```javascript
// ✅ 正しい実装
element.textContent = userInput;

// ❌ 禁止
element.innerHTML = userInput;

// ✅ サニタイズ関数（フォーム処理で必ず使用）
function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
```

### 2-3. フォームスパム対策（honeypot）
お問い合わせフォームに必須設置：
```html
<!-- BOT対策：人間には見えない -->
<input
  type="text"
  name="_gotcha"
  tabindex="-1"
  autocomplete="off"
  aria-hidden="true"
  style="position:absolute; left:-9999px; opacity:0;">
```

```javascript
// 送信前にhoneypotチェック
function isBot(form) {
  return form.querySelector('[name="_gotcha"]').value !== '';
}
```

### 2-4. 外部リンクの安全設定
全外部リンクに必須：
```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
```

### 2-5. フォーム送信エラーハンドリング
```javascript
async function submitForm(formData) {
  try {
    const response = await fetch(CONFIG.FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) throw new Error(`送信エラー: ${response.status}`);

    // 成功：サンクスメッセージ表示
    showMessage('success', 'お問い合わせを受け付けました。3営業日以内にご連絡します。');
    form.reset();

  } catch (error) {
    // 失敗：エラーメッセージ表示
    showMessage('error', '送信に失敗しました。時間をおいて再度お試しください。');
  }
}
```

### 2-6. 機密情報の管理
```javascript
// js/config.js（.gitignoreで必ず除外）
const CONFIG = {
  FORMSPREE_ENDPOINT: 'https://formspree.io/f/[YOUR_ID]',
};
```

**.gitignore 必須設定:**
```
js/config.js
.env
*.env.local
.DS_Store
Thumbs.db
*.log
node_modules/
```

---

## 3. 品質チェックリスト

> コード生成後、出力前に以下を自己確認すること

### HTML
- [ ] 閉じタグ漏れがないか
- [ ] `<html lang="ja">` が設定されているか
- [ ] 各ページに `<title>` タグがあるか（ページ名 | サイト名）
- [ ] 各ページに `<meta name="description">` があるか（120文字以内）
- [ ] 全画像に `alt` 属性があるか（装飾画像は `alt=""`）
- [ ] 各ページに `<h1>` タグが **1つだけ** あるか
- [ ] フォームの `<label>` と `<input>` が `for`/`id` で紐付いているか

### SEO
- [ ] OGP タグ（og:title / og:description / og:image / og:url）が全ページにあるか
- [ ] canonical タグが全ページにあるか
- [ ] 死リンク（存在しない href）がないか

### CSS
- [ ] 未使用 CSS クラスがないか
- [ ] 768px 以下でレイアウトが崩れていないか
- [ ] 画像に `width` / `height` 属性があるか（CLS 対策）
- [ ] CSS 変数（カラー・スペーシング）を一貫して使っているか

### JavaScript
- [ ] `console.log` が残っていないか
- [ ] try/catch によるエラーハンドリングがあるか
- [ ] `innerHTML` への直接代入がないか

### パフォーマンス
- [ ] CSS は `<head>` 内に配置されているか
- [ ] JS は `</body>` 直前 または `defer` 付きか
- [ ] ファーストビュー外の画像に `loading="lazy"` があるか
- [ ] Google フォントに `display=swap` が設定されているか

### アクセシビリティ
- [ ] キーボードのみで操作できるか（`focus` 状態が視覚的に見えるか）
- [ ] アイコンのみのボタンに `aria-label` があるか
- [ ] カラーコントラスト比が **4.5:1** 以上か

### セキュリティ
- [ ] 全 HTML に CSP メタタグがあるか
- [ ] 外部リンクに `rel="noopener noreferrer"` があるか
- [ ] フォームに honeypot フィールドがあるか
- [ ] `config.js` が `.gitignore` に含まれているか

---

## 4. SEO メタタグ テンプレート

全ページの `<head>` に設定（ページごとに内容を変更）：
```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- SEO基本 -->
  <title>ページタイトル | [名前] Webデザイナー</title>
  <meta name="description" content="ページの説明（120文字以内）">
  <link rel="canonical" href="https://[ドメイン]/[パス]/">

  <!-- OGP -->
  <meta property="og:type"        content="website">
  <meta property="og:title"       content="ページタイトル">
  <meta property="og:description" content="ページの説明">
  <meta property="og:url"         content="https://[ドメイン]/[パス]/">
  <meta property="og:image"       content="https://[ドメイン]/images/ogp.jpg">
  <meta property="og:site_name"   content="[名前] Portfolio">
  <meta property="og:locale"      content="ja_JP">

  <!-- Twitter Card -->
  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="ページタイトル">
  <meta name="twitter:description" content="ページの説明">
  <meta name="twitter:image"       content="https://[ドメイン]/images/ogp.jpg">

  <!-- CSP -->
  <meta http-equiv="Content-Security-Policy"
    content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; form-action https://formspree.io; connect-src https://formspree.io;">

  <!-- フォント -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">

  <!-- CSS -->
  <link rel="stylesheet" href="/css/reset.css">
  <link rel="stylesheet" href="/css/style.css">
</head>
```

---

## 5. 最終公開前チェックツール

| ツール | 用途 | URL |
|---|---|---|
| W3C Validator | HTML 構文エラー検出 | https://validator.w3.org |
| PageSpeed Insights | 速度・SEO スコア確認 | https://pagespeed.web.dev |
| Lighthouse | 総合品質スコア（Chrome DevTools） | ブラウザ内 |
| WAVE | アクセシビリティチェック | https://wave.webaim.org |
| OGP確認 | SNS シェアプレビュー | https://ogp.biz |

**Lighthouse 目標スコア:**

| 項目 | 目標 |
|---|---|
| Performance | 80点以上 |
| Accessibility | 90点以上 |
| Best Practices | 90点以上 |
| SEO | 90点以上 |
