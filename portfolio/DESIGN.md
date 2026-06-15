# DESIGN.md — UIデザイン仕様書

---

## デザインコンセプト

- **方向性**: ミニマル × プロフェッショナル × モダン
- **印象**: 「信頼できる・センスがある・仕事が速い」
- **トレンド**: Bento Grid / Dark Base / Micro Animation
- **NG**: Bootstrap丸出し / アニメーション多用 / カラフルすぎる

---

## カラーシステム

```css
:root {
  /* ── ベースカラー ── */
  --color-bg-primary:     #0F0F13;                  /* メイン背景 */
  --color-bg-secondary:   #1A1A24;                  /* カード背景 */
  --color-bg-tertiary:    #252533;                  /* ホバー背景 */

  /* ── テキスト ── */
  --color-text-primary:   #F0F0F5;                  /* メインテキスト */
  --color-text-secondary: #9090A8;                  /* サブテキスト */
  --color-text-muted:     #606070;                  /* 補足テキスト */

  /* ── アクセント ── */
  --color-accent:         #6C63FF;                  /* メインアクセント */
  --color-accent-hover:   #8B85FF;                  /* ホバー時 */
  --color-accent-glow:    rgba(108, 99, 255, 0.3);  /* グロー効果 */

  /* ── ボーダー ── */
  --color-border:         rgba(255, 255, 255, 0.08);
  --color-border-hover:   rgba(255, 255, 255, 0.16);

  /* ── ステータス ── */
  --color-success:        #4CAF82;
  --color-error:          #FF6B6B;
}
```

---

## タイポグラフィ

```css
:root {
  /* ── フォントファミリー ── */
  --font-display: 'Inter', sans-serif;          /* 英字見出し */
  --font-body:    'Noto Sans JP', sans-serif;   /* 本文・日本語 */

  /* ── フォントサイズ（clampで可変） ── */
  --text-hero:   clamp(2.5rem, 8vw, 6rem);     /* ヒーロー見出し */
  --text-h1:     clamp(2rem,   5vw, 3.5rem);   /* H1 */
  --text-h2:     clamp(1.5rem, 3vw, 2.25rem);  /* H2 */
  --text-h3:     clamp(1.1rem, 2vw, 1.5rem);   /* H3 */
  --text-body:   1rem;                          /* 本文（最小16px） */
  --text-small:  0.875rem;                      /* 補足 */
  --text-label:  0.75rem;                       /* ラベル */

  /* ── 行間・字間 ── */
  --leading-tight:  1.2;
  --leading-normal: 1.6;
  --leading-loose:  1.8;
  --tracking-wide:  0.08em;
}
```

**Googleフォント読み込み（全HTMLのheadに必須）:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
```

---

## スペーシング

```css
:root {
  --space-xs:  0.5rem;   /*  8px */
  --space-sm:  1rem;     /* 16px */
  --space-md:  1.5rem;   /* 24px */
  --space-lg:  2.5rem;   /* 40px */
  --space-xl:  4rem;     /* 64px */
  --space-2xl: 6rem;     /* 96px */
  --space-3xl: 8rem;     /* 128px */

  /* セクション余白（広めがトレンド） */
  --section-padding: clamp(4rem, 10vw, 8rem);
}
```

---

## コンポーネント

### レイアウト共通
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}
section {
  padding: var(--section-padding) 0;
}
```

### Bento Grid（制作実績）
```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-sm);
}
.bento-card--large { grid-column: span 7; grid-row: span 2; }
.bento-card--small { grid-column: span 5; }

@media (max-width: 768px) {
  .bento-card--large,
  .bento-card--small { grid-column: span 12; }
}
```

### カード
```css
.card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: var(--space-lg);
  transition: border-color 0.3s ease, transform 0.3s ease;
}
.card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-4px);
}
```

### ボタン（Primary）
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  background: var(--color-accent);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.875rem 2rem;
  font-size: var(--text-body);
  font-weight: 600;
  letter-spacing: var(--tracking-wide);
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s ease, box-shadow 0.2s ease;
}
.btn-primary:hover {
  background: var(--color-accent-hover);
  box-shadow: 0 0 24px var(--color-accent-glow);
}
```

### ボタン（Ghost）
```css
.btn-ghost {
  display: inline-flex;
  align-items: center;
  background: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.875rem 2rem;
  font-size: var(--text-body);
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.btn-ghost:hover {
  border-color: var(--color-accent);
  background: var(--color-bg-secondary);
}
```

### ナビゲーション
```css
.nav {
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  background: rgba(15, 15, 19, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  z-index: 100;
}
.nav-link {
  position: relative;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 1px;
  background: var(--color-accent);
  transition: width 0.3s ease;
}
.nav-link:hover,
.nav-link.is-active          { color: var(--color-text-primary); }
.nav-link:hover::after,
.nav-link.is-active::after   { width: 100%; }
```

### グロー背景装飾
```css
.hero-glow {
  position: absolute;
  width: 600px; height: 600px;
  background: var(--color-accent-glow);
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
}
```

### セクションラベル
```css
.section-label {
  display: inline-block;
  font-size: var(--text-label);
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-sm);
}
```

---

## アニメーション

### 基本ルール
- 意味のある場所だけに使う
- `prefers-reduced-motion` を必ず考慮する
- トランジション時間は **0.2〜0.6秒** に収める
- ふわふわ・くるくる・バウンス系は禁止

### スクロールフェードイン
```css
.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-in.is-visible {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  .fade-in { opacity: 1; transform: none; transition: none; }
}
```

```javascript
// Intersection Observer でスクロール時にフェードイン
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // 一度表示したら解除
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
```

### タイミング関数
```css
:root {
  --ease-out:    cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

---

## デザイン禁止事項

- グラデーション背景の多用（1〜2箇所まで）
- Bootstrap のデフォルトデザインそのまま使用
- `box-shadow` の乱用（カード・ボタンのみに限定）
- 本文フォントサイズ 16px 未満
- カラーシステム外の色を使用
- `!important` の使用
- インラインスタイル（`style` 属性）の多用
