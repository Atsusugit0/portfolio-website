# SEO最適化ガイド - atsushi90.com

このドキュメントでは、ポートフォリオサイトのSEO最適化の実装内容と、今後の運用方法をまとめています。

---

## 📊 実装済みのSEO対策

### ✅ 1. メタタグ最適化（index.html）

すべてのページに以下のメタタグが実装されています：

```html
<!-- 基本メタタグ -->
<title>Atsushi Sugimoto's Portfolio</title>
<meta name="description" content="杉本篤司のポートフォリオサイト。岐阜県在住のマーケター&デザイナーです。">
<meta name="keywords" content="デザイナー, マーケター, ポートフォリオ, Web Design, UI/UX, 広告デザイン, バナー, フライヤー, 杉本篤司, 岐阜県">
<meta name="author" content="Atsushi Sugimoto">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://atsushi90.com/">

<!-- Open Graph (Facebook, LinkedIn) -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://atsushi90.com/">
<meta property="og:title" content="Atsushi Sugimoto's Portfolio">
<meta property="og:description" content="杉本篤司のポートフォリオサイト。岐阜県在住のマーケター&デザイナーです。">
<meta property="og:image" content="https://atsushi90.com/images/profile.jpg">
<meta property="og:site_name" content="Atsushi Sugimoto's Portfolio">
<meta property="og:locale" content="ja_JP">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://atsushi90.com/">
<meta name="twitter:title" content="Atsushi Sugimoto's Portfolio">
<meta name="twitter:description" content="杉本篤司のポートフォリオサイト。岐阜県在住のマーケター&デザイナーです。">
<meta name="twitter:image" content="https://atsushi90.com/images/profile.jpg">
```

---

### ✅ 2. sitemap.xml（サイトマップ）

**ファイル名**: `sitemap.xml`（ルートディレクトリ）

**目的**: 検索エンジンにサイトの全ページを通知し、効率的にクロールさせる

**含まれるページ**:
- トップページ（https://atsushi90.com/）
- お問い合わせページ（https://atsushi90.com/contact.html）
- プライバシーポリシー（https://atsushi90.com/privacy_policy.html）
- 作品詳細ページ × 7件

**各ページの優先度（priority）**:
- トップページ: 1.0（最高）
- 作品詳細ページ: 0.9（高）
- お問い合わせページ: 0.8（高）
- プライバシーポリシー: 0.5（中）

**更新頻度（changefreq）**:
- トップページ: weekly（週次）
- 作品詳細ページ: monthly（月次）
- お問い合わせページ: monthly（月次）
- プライバシーポリシー: yearly（年次）

---

### ✅ 3. robots.txt

**ファイル名**: `robots.txt`（ルートディレクトリ）

**目的**: 検索エンジンクローラーの動作を制御

**設定内容**:
```
User-agent: *
Allow: /

Sitemap: https://atsushi90.com/sitemap.xml
```

- すべての検索エンジンに全ページのクロールを許可
- サイトマップの場所を明示

---

### ✅ 4. JSON-LD構造化データ

**目的**: 検索結果でリッチスニペット（拡張情報）を表示

**実装内容**:

#### 4-1. Person（個人情報）
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "杉本篤司",
  "alternateName": "Atsushi Sugimoto",
  "url": "https://atsushi90.com/",
  "image": "https://atsushi90.com/images/profile.jpg",
  "jobTitle": "Web Designer & Marketer",
  "description": "岐阜県在住のマーケター&デザイナー。Web Design、UI/UX、広告デザインなど、幅広いプロジェクトを手がけています。",
  "knowsAbout": [
    "Web Design", "UI/UX Design", "Advertising Design",
    "Digital Marketing", "Google Ads", "Google Analytics",
    "HTML/CSS/JavaScript", "Figma", "Photoshop", "Illustrator"
  ]
}
```

#### 4-2. WebSite（サイト情報）
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Atsushi Sugimoto's Portfolio",
  "url": "https://atsushi90.com/",
  "description": "杉本篤司のポートフォリオサイト。岐阜県在住のマーケター&デザイナーです。",
  "author": {
    "@type": "Person",
    "name": "杉本篤司"
  }
}
```

---

## 🚀 Google Search Console への登録

### Step 1: Google Search Console にアクセス

1. [Google Search Console](https://search.google.com/search-console/) にアクセス
2. Googleアカウントでログイン

### Step 2: プロパティを追加

1. 左上の「プロパティを追加」をクリック
2. **URLプレフィックス**を選択
3. URLに `https://atsushi90.com` を入力
4. 「続行」をクリック

### Step 3: 所有権の確認

**推奨方法: HTMLファイルアップロード**

1. Google が提供する確認用HTMLファイル（例: `google1234567890abcdef.html`）をダウンロード
2. ファイルをプロジェクトのルートディレクトリにアップロード
3. GitHubにプッシュ:
   ```bash
   git add google*.html
   git commit -m "Add Google Search Console verification file"
   git push
   ```
4. Amplify で自動デプロイ完了後、Google Search Console で「確認」をクリック

**代替方法: HTMLタグ**

1. Google が提供するメタタグをコピー:
   ```html
   <meta name="google-site-verification" content="XXXXXXXXXXXX" />
   ```
2. `index.html` の `<head>` 内に追加
3. GitHubにプッシュして確認

### Step 4: サイトマップを登録

1. Google Search Console の左メニュー「サイトマップ」を開く
2. 「新しいサイトマップの追加」に `https://atsushi90.com/sitemap.xml` を入力
3. 「送信」をクリック

**確認ポイント**:
- ステータスが「成功しました」になるまで数時間〜数日かかる
- 「カバレッジ」でインデックス登録されたページ数を確認

---

## 📈 パフォーマンス最適化（推奨）

### 1. 画像の最適化

**現状の課題**:
- 画像がJPG/PNG形式で、ファイルサイズが大きい可能性

**改善方法**:
- **WebP形式に変換**してファイルサイズを50〜80%削減
- オンライン変換ツール: [Squoosh](https://squoosh.app/) / [TinyPNG](https://tinypng.com/)

**実装例**:
```html
<picture>
  <source srcset="images/profile.webp" type="image/webp">
  <img src="images/profile.jpg" alt="プロフィール画像">
</picture>
```

---

### 2. 画像の遅延読み込み（Lazy Loading）

**目的**: 初回ページ読み込み速度を向上

**実装方法**:
```html
<img src="images/banner.jpg" alt="バナー" loading="lazy">
```

すべての `<img>` タグに `loading="lazy"` を追加します。

---

### 3. キャッシュ最適化

**AWS Amplify / CloudFront の設定**:

1. Amplify コンソール → **App settings** → **Build settings**
2. カスタムヘッダーを追加:
   ```yaml
   customHeaders:
     - pattern: '**/*.jpg'
       headers:
         - key: 'Cache-Control'
           value: 'public, max-age=31536000, immutable'
     - pattern: '**/*.png'
       headers:
         - key: 'Cache-Control'
           value: 'public, max-age=31536000, immutable'
     - pattern: '**/*.css'
       headers:
         - key: 'Cache-Control'
           value: 'public, max-age=604800'
     - pattern: '**/*.js'
       headers:
         - key: 'Cache-Control'
           value: 'public, max-age=604800'
   ```

---

## 📝 作品を追加した際のSEO対応

新しい作品を追加するたびに、以下の手順を実施してください：

### Step 1: sitemap.xml を更新

`sitemap.xml` に新しい作品ページのURLを追加:

```xml
<url>
    <loc>https://atsushi90.com/work-detail-new-work.html</loc>
    <lastmod>2026-03-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
</url>
```

### Step 2: 作品詳細ページにメタタグを追加

各作品詳細ページ（`work-detail-*.html`）にもメタタグを追加:

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>作品タイトル | 杉本敦ポートフォリオ</title>
    <meta name="description" content="作品の説明文...">
    <link rel="canonical" href="https://atsushi90.com/work-detail-new-work.html">
    
    <!-- Open Graph -->
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://atsushi90.com/work-detail-new-work.html">
    <meta property="og:title" content="作品タイトル">
    <meta property="og:description" content="作品の説明文...">
    <meta property="og:image" content="https://atsushi90.com/images/new-work.jpg">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="作品タイトル">
    <meta name="twitter:description" content="作品の説明文...">
    <meta name="twitter:image" content="https://atsushi90.com/images/new-work.jpg">
</head>
```

### Step 3: GitHub にプッシュ

```bash
git add sitemap.xml work-detail-new-work.html images/new-work.jpg
git commit -m "Add new work: 作品タイトル + Update sitemap"
git push
```

### Step 4: Google Search Console でサイトマップを再送信

1. Google Search Console → **サイトマップ**
2. 既存のサイトマップを削除
3. `https://atsushi90.com/sitemap.xml` を再度送信

---

## 🔍 SEO効果の測定

### Google Search Console で確認できる指標

1. **検索パフォーマンス**
   - 検索クエリ（どんなキーワードで検索されているか）
   - クリック数
   - 表示回数
   - 平均掲載順位
   - CTR（クリック率）

2. **カバレッジ**
   - インデックス登録されたページ数
   - エラーページの確認

3. **モバイルユーザビリティ**
   - モバイル対応の問題を検出

4. **Core Web Vitals**
   - ページ読み込み速度
   - ユーザー体験指標（LCP, FID, CLS）

---

## 📌 チェックリスト

作品を追加・更新するたびに確認：

- [ ] sitemap.xml に新しいページを追加
- [ ] 作品詳細ページにメタタグを設定
- [ ] 画像のalt属性を設定
- [ ] GitHubにプッシュしてAmplifyで自動デプロイ
- [ ] Google Search Console でサイトマップを再送信
- [ ] 検索結果に反映されるまで待機（通常1〜2週間）

---

## 📚 参考リンク

- [Google Search Console](https://search.google.com/search-console/)
- [Google検索セントラル - SEOスターターガイド](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=ja)
- [Schema.org - 構造化データ](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)

---

## 🎯 今後の改善案

1. **Google Analytics 4（GA4）の導入**
   - サイト訪問者の行動を詳細に分析

2. **ブログセクションの追加**
   - デザインやマーケティングに関する記事を投稿してSEO強化

3. **SNSシェアボタンの設置**
   - 作品詳細ページにシェアボタンを追加してSNS流入を増やす

4. **多言語対応（英語版）**
   - `hreflang` タグで多言語SEOを強化

5. **定期的なコンテンツ更新**
   - 新しい作品を定期的に追加して検索エンジンの評価を向上

---

**最終更新日**: 2026-03-01  
**作成者**: Assistant
