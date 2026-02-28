# 📚 ポートフォリオ作品追加ガイド

このガイドでは、ポートフォリオサイトに新しい作品を追加する方法を詳しく解説します。

---

## 🎯 作品追加の全体フロー

```
1. 画像を準備
   ↓
2. 作品詳細ページ（HTML）を作成
   ↓
3. js/works-data.js にデータ追加
   ↓
4. index.html に作品カード追加
   ↓
5. 動作確認
```

---

## 📋 Step 1: 画像を準備

### 保存場所
```
images/【作品名】.jpg
```

### 推奨仕様
- **フォーマット**: JPG または PNG
- **サイズ**: 横 1200px 以上推奨
- **ファイル容量**: 200KB 以下が理想（ページ速度のため）
- **縦横比**: 自由（詳細ページで max-width: 900px に自動調整されます）

### 例
```
images/new-work-sample.jpg
```

---

## 📄 Step 2: 作品詳細ページを作成

### ファイル名の命名規則
```
work-detail-【作品ID】.html
```

### 作成方法（テンプレートをコピー）

#### 方法 A: テンプレートから作成（推奨）

1. **`work-detail-template.html` をコピー**
   ```bash
   cp work-detail-template.html work-detail-new-work.html
   ```

2. **以下のプレースホルダーを置き換え**

| プレースホルダー | 置き換え内容 | 例 |
|----------------|------------|-----|
| `【作品タイトル】` | 作品のタイトル | 新商品のパッケージデザイン |
| `【作品の説明文】` | meta description | 食品パッケージのデザイン提案 |
| `【カテゴリー1】`<br>`【カテゴリー2】` | カテゴリータグ | Branding<br>Thumbnail |
| `【作品のサブタイトル・説明】` | サブタイトル | パッケージデザイン提案 |
| `【画像ファイル名】` | 画像ファイル名 | new-work-sample |
| `【制作期間】` | 制作にかかった時間 | 8時間 |
| `【クライアント名】` | クライアント | 株式会社〇〇 / N/A |
| `【使用ツール】` | 使用したツール | Illustrator, Photoshop |
| `【プロジェクトの概要を記述】` | プロジェクト概要の文章 | このプロジェクトでは… |
| `【制作のポイントを記述】` | 制作ポイントの文章 | ・ブランド統一<br>・視認性向上… |

#### 例: 置き換え後の主要部分

```html
<head>
    <title>新商品のパッケージデザイン - Portfolio</title>
    <meta name="description" content="食品パッケージのデザイン提案">
</head>

<section class="work-detail-hero">
    <div class="container">
        <div class="work-detail-header">
            <div class="work-categories">
                <span class="category-tag">Branding</span>
                <span class="category-tag">Thumbnail</span>
            </div>
            <h1 class="work-detail-title">新商品のパッケージデザイン</h1>
            <p class="work-detail-subtitle">パッケージデザイン提案</p>
        </div>
    </div>
</section>

<div class="work-main-image">
    <img src="images/new-work-sample.jpg" alt="新商品のパッケージデザイン">
</div>

<div class="project-info-grid">
    <div class="project-info-item">
        <h3><i class="fas fa-calendar"></i> 期間</h3>
        <p>8時間</p>
    </div>
    <div class="project-info-item">
        <h3><i class="fas fa-user"></i> クライアント</h3>
        <p>株式会社〇〇</p>
    </div>
    <div class="project-info-item">
        <h3><i class="fas fa-tools"></i> 使用ツール</h3>
        <p>Illustrator, Photoshop</p>
    </div>
</div>

<div class="project-content">
    <div class="content-section">
        <h2>プロジェクト概要</h2>
        <p>
            このプロジェクトでは、新商品の食品パッケージデザインを提案しました。
            ターゲット層は30-40代の健康志向の女性で、ナチュラルで温かみのある
            デザインを目指しました。
        </p>
    </div>

    <div class="content-section">
        <h2>制作のポイント</h2>
        <ul class="key-points">
            <li>
                <strong>ブランドアイデンティティの統一</strong><br>
                既存商品ラインとの一貫性を保ちながら、新商品の特徴を際立たせました。
            </li>
            <li>
                <strong>視認性の向上</strong><br>
                店頭での目立ちやすさを考慮し、配色とタイポグラフィを最適化しました。
            </li>
            <li>
                <strong>環境配慮のメッセージ</strong><br>
                エコフレンドリーな素材使用を視覚的に表現し、ブランド価値を強化しました。
            </li>
            <li>
                <strong>印刷適応性</strong><br>
                CMYK対応、特色指定など、実際の印刷工程を考慮した設計を行いました。
            </li>
        </ul>
    </div>
</div>
```

---

## 📝 Step 3: js/works-data.js にデータ追加

### ファイル場所
```
js/works-data.js
```

### 追加場所
配列 `worksData` の**最後**に新しいオブジェクトを追加します。

### 追加コード例

```javascript
const worksData = [
    // ... 既存の作品データ ...
    {
        id: 'hinamatsuri-chirashi',
        title: 'ひな祭りのちらし寿司',
        category: [CATEGORIES.ADS],
        categoryLabel: 'Ads',
        description: 'ちらし寿司のフライヤーデザイン',
        detailPage: 'work-detail-hinamatsuri-chirashi.html'
    },
    // ↓↓↓ ここに新しい作品を追加 ↓↓↓
    {
        id: 'new-work',                    // 作品の一意なID（英数字、ハイフン可）
        title: '新商品のパッケージデザイン',  // 作品タイトル
        category: [CATEGORIES.BRANDING, CATEGORIES.THUMBNAIL],  // カテゴリー（配列）
        categoryLabel: 'Branding / Thumbnail',  // 表示用カテゴリーラベル
        description: 'パッケージデザイン提案',  // 短い説明文
        detailPage: 'work-detail-new-work.html'  // 詳細ページのファイル名
    }
];
```

### カテゴリー一覧

| カテゴリー変数 | 表示名 | 使用例 |
|--------------|--------|--------|
| `CATEGORIES.WEB` | Web Design | Webサイト |
| `CATEGORIES.UI` | UI/UX | UIデザイン、アプリ |
| `CATEGORIES.ADS` | Ads | 広告、バナー、フライヤー |
| `CATEGORIES.BRANDING` | Branding | ブランディング、ロゴ |
| `CATEGORIES.THUMBNAIL` | Thumbnail | サムネイル、パッケージ |

### 複数カテゴリーの例

```javascript
// 1つのカテゴリー
category: [CATEGORIES.ADS]
categoryLabel: 'Ads'

// 2つのカテゴリー
category: [CATEGORIES.WEB, CATEGORIES.UI]
categoryLabel: 'Web Design / UI/UX'

// 3つのカテゴリー
category: [CATEGORIES.WEB, CATEGORIES.UI, CATEGORIES.BRANDING]
categoryLabel: 'Web Design / UI/UX / Branding'
```

---

## 🎨 Step 4: index.html に作品カードを追加

### ファイル場所
```
index.html
```

### 追加場所
Works セクションの `<div class="works-grid">` 内の**最後**に追加します。

### 追加コード例

```html
<!-- Work Item 7 （番号は現在の作品数+1） -->
<a href="work-detail-new-work.html" class="work-item" data-category="branding thumbnail" data-work-id="new-work">
    <div class="work-image">
        <img src="images/new-work-sample.jpg" alt="新商品のパッケージデザイン" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <div class="work-info">
        <h3 class="work-title">新商品のパッケージデザイン</h3>
        <p class="work-category">Branding / Thumbnail</p>
        <p class="work-description">パッケージデザイン提案</p>
    </div>
</a>
```

### 重要な属性

| 属性 | 説明 | 例 |
|------|------|-----|
| `href` | 詳細ページのURL | `work-detail-new-work.html` |
| `data-category` | カテゴリー（**小文字スペース区切り**） | `"branding thumbnail"` |
| `data-work-id` | 作品ID（js/works-data.js の id と一致） | `"new-work"` |
| `src` | 画像のパス | `images/new-work-sample.jpg` |
| `alt` | 画像の説明 | `"新商品のパッケージデザイン"` |

### data-category の対応表

| カテゴリー表示名 | data-category 値 |
|----------------|-----------------|
| Ads | `"ads"` |
| Web Design | `"web"` |
| UI/UX | `"ui"` |
| Branding | `"branding"` |
| Thumbnail | `"thumbnail"` |
| Web Design / UI/UX | `"web ui"` |
| Web Design / Branding | `"web branding"` |
| Branding / Thumbnail | `"branding thumbnail"` |

---

## ✅ Step 5: 動作確認

### チェックリスト

- [ ] **画像が表示される**
  - `images/` フォルダに画像が保存されているか
  - ファイル名が正しいか

- [ ] **Works 一覧に表示される**
  - `index.html` を開いて作品カードが見えるか
  - 「All」フィルターで表示されるか

- [ ] **フィルターが動作する**
  - 該当カテゴリーをクリックして表示されるか
  - 他のカテゴリーでは非表示になるか

- [ ] **詳細ページが開く**
  - 作品カードをクリックして詳細ページに遷移するか
  - 画像、タイトル、説明が正しく表示されるか

- [ ] **ナビゲーションが動作する**
  - 「前の作品」「次の作品」ボタンが表示されるか
  - フィルター状態が保持されるか

---

## 📁 完全なファイル構成例

```
portfolio/
├── images/
│   ├── new-work-sample.jpg          ← 新規追加
│   ├── flyer-design.jpg
│   ├── logo-design.jpg
│   └── ...
├── work-detail-new-work.html        ← 新規作成
├── work-detail-template.html        （テンプレート）
├── index.html                       ← 追記
├── js/
│   ├── works-data.js                ← 追記
│   ├── categories.js
│   └── main.js
└── css/
    ├── style.css
    └── work-detail.css
```

---

## 🚀 クイックスタート：実際の追加手順

### 例：「春のキャンペーンポスター」を追加する場合

#### 1. 画像を準備
```bash
# images/spring-campaign.jpg を用意
```

#### 2. 詳細ページを作成
```bash
# work-detail-template.html をコピー
cp work-detail-template.html work-detail-spring-campaign.html
```

テキストエディタで開いて以下を置き換え：
- タイトル → 春のキャンペーンポスター
- カテゴリー → Ads
- 画像 → spring-campaign.jpg
- 制作期間 → 5時間
- ツール → Illustrator
- 概要とポイントを記入

#### 3. js/works-data.js に追加

```javascript
{
    id: 'spring-campaign',
    title: '春のキャンペーンポスター',
    category: [CATEGORIES.ADS],
    categoryLabel: 'Ads',
    description: '春の新商品キャンペーンポスター',
    detailPage: 'work-detail-spring-campaign.html'
}
```

#### 4. index.html に追加

```html
<a href="work-detail-spring-campaign.html" class="work-item" data-category="ads" data-work-id="spring-campaign">
    <div class="work-image">
        <img src="images/spring-campaign.jpg" alt="春のキャンペーンポスター" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <div class="work-info">
        <h3 class="work-title">春のキャンペーンポスター</h3>
        <p class="work-category">Ads</p>
        <p class="work-description">春の新商品キャンペーンポスター</p>
    </div>
</a>
```

#### 5. ブラウザで確認

ハードリフレッシュ（Ctrl+Shift+R / Cmd+Shift+R）して確認！

---

## 💡 よくある質問

### Q1: カテゴリーを新しく追加したい

**A:** `js/categories.js` を編集します。

```javascript
const CATEGORIES = {
    ALL: 'all',
    WEB: 'web',
    UI: 'ui',
    ADS: 'ads',
    BRANDING: 'branding',
    THUMBNAIL: 'thumbnail',
    MOTION: 'motion'  // ← 新規追加
};
```

そして `index.html` のフィルターボタンに追加：

```html
<button class="filter-btn" data-filter="motion">Motion</button>
```

### Q2: 作品の順番を変えたい

**A:** `js/works-data.js` の配列内で順序を入れ替えてください。**配列の上から順に表示されます**。

### Q3: 作品を削除したい

**A:** 以下の3箇所から削除：
1. `js/works-data.js` から該当オブジェクトを削除
2. `index.html` から該当カードを削除
3. 詳細ページファイル（work-detail-xxx.html）を削除（任意）

### Q4: 画像が表示されない

**A:** 以下を確認：
- 画像ファイルが `images/` フォルダにあるか
- ファイル名が正しいか（大文字小文字も区別されます）
- 画像のパスが正しいか（`images/【ファイル名】.jpg`）
- ブラウザのキャッシュをクリア（ハードリフレッシュ）

### Q5: フィルターが動作しない

**A:** 以下を確認：
- `data-category` が小文字で正しく記述されているか
- `js/works-data.js` の `category` と `index.html` の `data-category` が一致しているか
- JavaScript ファイルが正しく読み込まれているか（ブラウザの開発者ツールで確認）

---

## 📚 参考：既存作品の構成

現在のポートフォリオには以下の6作品があります：

| # | 作品ID | ファイル名 | カテゴリー |
|---|--------|----------|----------|
| 1 | hokkaido-winter-banner | work-detail-banner-sample01.html | Ads |
| 2 | fashion-sale-banner | work-detail-banner-sample02.html | Ads |
| 3 | portfolio-prototype | work-detail-portfolio-prototype.html | Web Design / UI/UX |
| 4 | logo-design | work-detail-logo-design.html | Web Design / Branding |
| 5 | flyer-design | work-detail-flyer-design.html | Ads |
| 6 | hinamatsuri-chirashi | work-detail-hinamatsuri-chirashi.html | Ads |

これらを参考にしてください！

---

## 🎉 まとめ

### 作品追加の3ステップ

1. **`work-detail-template.html` をコピー**して内容を編集
2. **`js/works-data.js`** に作品データを追加
3. **`index.html`** に作品カードを追加

この手順を繰り返すだけで、無限に作品を追加できます！

---

## 📞 サポート

不明点や問題が発生した場合は、以下を確認してください：

1. このガイドの手順を再確認
2. ブラウザの開発者ツール（F12）でエラーをチェック
3. 既存の作品ファイルを参考に比較
4. ファイルパスや名前のスペルミスを確認

Happy Coding! 🚀
