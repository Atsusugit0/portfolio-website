# 作品追加ガイド

このドキュメントでは、ポートフォリオサイトに新しい作品を追加する手順を説明します。

## 📋 目次

1. [概要](#概要)
2. [必要な3つのステップ](#必要な3つのステップ)
3. [詳細な手順](#詳細な手順)
4. [画像の追加方法](#画像の追加方法)
5. [カテゴリーについて](#カテゴリーについて)
6. [実践例](#実践例)
7. [チェックリスト](#チェックリスト)
8. [トラブルシューティング](#トラブルシューティング)

---

## 概要

新しい作品を追加するには、以下の3つのファイルを編集する必要があります：

1. **HTMLファイル** - 作品詳細ページ（`work-detail-xxx.html`）
2. **js/works-data.js** - 作品データの登録
3. **index.html** - メインページの作品一覧に追加

---

## 必要な3つのステップ

### ステップ1: 作品詳細ページのHTMLファイルを作成

既存の `work-detail.html` をコピーして、新しいファイルを作成します。

```bash
例: work-detail-new-project.html
```

### ステップ2: `js/works-data.js` に作品データを追加

作品の情報を登録します。

### ステップ3: `index.html` に作品カードを追加

メインページの作品一覧に新しい作品を表示します。

---

## 詳細な手順

### 📄 ステップ1: HTMLファイルの作成

1. 既存の `work-detail.html` ファイルをコピー
2. 新しい名前に変更（例: `work-detail-restaurant.html`）
3. ファイル内の以下の内容を編集：
   - `<title>` タグ
   - `.work-detail-title`（作品タイトル）
   - `.work-detail-subtitle`（カテゴリー）
   - プロジェクト情報（期間、クライアント、使用ツール、カテゴリ）
   - プロジェクト概要
   - 制作のポイント
   - 成果（Results）

**編集箇所の例:**
```html
<!-- タイトル -->
<h1 class="work-detail-title">Your New Project</h1>
<p class="work-detail-subtitle">Web Design / UI/UX</p>

<!-- プロジェクト情報 -->
<div class="project-info-item">
    <h3><i class="fas fa-calendar"></i> 期間</h3>
    <p>2026年1月 - 2026年3月</p>
</div>
```

---

### 💾 ステップ2: `js/works-data.js` にデータを追加

`worksData` 配列に新しいオブジェクトを追加します。

**ファイルの場所:** `js/works-data.js`

**追加する形式:**
```javascript
const worksData = [
    // 既存の作品...
    
    // ここに新しい作品を追加 ↓
    {
        id: 'your-new-project',              // ユニークなID（英数字とハイフン）
        title: 'Your New Project',           // 作品タイトル
        category: ['web', 'branding'],       // カテゴリー（配列で複数指定可能）
        categoryLabel: 'Web Design / Branding', // 表示用カテゴリー名
        description: '新しい作品の説明文',    // 簡単な説明（1-2行）
        detailPage: 'work-detail-new-project.html' // 詳細ページのファイル名
    }
];
```

**重要な注意点:**
- `id`: 他の作品と重複しないユニークな値
- `category`: 配列形式で指定（`['web']` または `['web', 'ui']`）
- `detailPage`: ステップ1で作成したHTMLファイル名と一致させる

---

### 🎨 ステップ3: `index.html` に作品カードを追加

メインページの作品一覧（`.works-grid`）に新しい作品を追加します。

**ファイルの場所:** `index.html`（約111行目以降の `.works-grid` 内）

**追加するHTML:**
```html
<!-- 新しい作品 -->
<a href="work-detail-new-project.html" 
   class="work-item" 
   data-category="web branding" 
   data-work-id="your-new-project">
    <div class="work-image">
        <!-- オプション1: 画像プレースホルダー -->
        <div class="image-placeholder">
            <i class="fas fa-image"></i>
        </div>
        
        <!-- オプション2: 実際の画像を使用する場合 -->
        <!-- <img src="images/your-project.jpg" alt="Your New Project"> -->
    </div>
    <div class="work-info">
        <h3 class="work-title">Your New Project</h3>
        <p class="work-category">Web Design / Branding</p>
        <p class="work-description">新しい作品の説明文</p>
    </div>
</a>
```

**重要な注意点:**
- `href`: ステップ1で作成したHTMLファイル名
- `data-category`: `js/works-data.js` の `category` 配列の値（スペース区切り）
- `data-work-id`: `js/works-data.js` の `id` と完全一致させる

---

## 画像の追加方法

### オプション1: プレースホルダーを使用（簡単）

```html
<div class="image-placeholder">
    <i class="fas fa-image"></i>
</div>
```

**メリット:**
- 画像がなくてもOK
- 統一感のあるデザイン
- グラデーション背景が自動適用

---

### オプション2: 実際の画像を使用（推奨）

```html
<img src="images/your-project.jpg" alt="プロジェクト名">
```

**推奨画像仕様:**
- **アスペクト比:** 16:10
- **解像度:** 1600×1000 px
- **フォーマット:** JPG または WebP
- **ファイルサイズ:** 500KB以下を推奨

**画像の配置場所:**
```
portfolio-website/
└── images/
    ├── your-project.jpg      ← ここに配置
    ├── your-project-2.jpg
    └── ...
```

---

## カテゴリーについて

### 利用可能なカテゴリー

現在のサイトでは以下のカテゴリーが設定されています：

| カテゴリー値 | フィルターボタン表示 | 説明 |
|------------|------------------|------|
| `web` | Web Design | Webサイトデザイン |
| `ads` | Ads | 広告デザイン |
| `ui` | UI/UX | UI/UXデザイン |
| `branding` | Branding | ブランディング |

### カテゴリーの指定方法

**単一カテゴリー:**
```javascript
category: ['web']
```
```html
data-category="web"
```

**複数カテゴリー:**
```javascript
category: ['web', 'ui']
```
```html
data-category="web ui"
```

### 新しいカテゴリーを追加する場合

1. `index.html` のフィルターボタンに追加
2. `js/works-data.js` の作品データに新しいカテゴリー値を使用
3. 作品カードの `data-category` に追加

**例: "Illustration" カテゴリーを追加**

**index.html:**
```html
<button class="filter-btn" data-filter="illustration">Illustration</button>
```

**js/works-data.js:**
```javascript
category: ['illustration']
```

**index.html (作品カード):**
```html
data-category="illustration"
```

---

## 実践例

### 例: 「Restaurant Website」を追加する

#### 1. HTMLファイルを作成

`work-detail.html` をコピーして `work-detail-restaurant.html` を作成

#### 2. `js/works-data.js` に追加

```javascript
const worksData = [
    // ... 既存の作品

    {
        id: 'restaurant-website',
        title: 'Restaurant Website',
        category: ['web'],
        categoryLabel: 'Web Design',
        description: 'レストランの魅力を引き出すWebサイトデザイン。予約システムとの連携も実現。',
        detailPage: 'work-detail-restaurant.html'
    }
];
```

#### 3. `index.html` に追加

```html
<a href="work-detail-restaurant.html" 
   class="work-item" 
   data-category="web" 
   data-work-id="restaurant-website">
    <div class="work-image">
        <img src="images/restaurant-website.jpg" alt="Restaurant Website">
    </div>
    <div class="work-info">
        <h3 class="work-title">Restaurant Website</h3>
        <p class="work-category">Web Design</p>
        <p class="work-description">レストランの魅力を引き出すWebサイトデザイン。予約システムとの連携も実現。</p>
    </div>
</a>
```

#### 4. `work-detail-restaurant.html` の内容を編集

- タイトル: Restaurant Website
- プロジェクト情報: 期間、クライアント、ツール等を更新
- 概要と制作ポイントを記述
- 成果を記載

---

## チェックリスト

新しい作品を追加する際は、以下を確認してください：

### 必須項目
- [ ] HTMLファイルを作成（`work-detail-xxx.html`）
- [ ] `js/works-data.js` の `worksData` 配列にデータを追加
- [ ] `index.html` の `.works-grid` に作品カードを追加
- [ ] `data-work-id` と `id` が完全一致
- [ ] `data-category` と `category` 配列の値が一致
- [ ] `detailPage` とHTMLファイル名が一致
- [ ] リンク（`href`）が正しく設定されている

### 内容の確認
- [ ] 作品タイトルを更新
- [ ] カテゴリー名を更新
- [ ] 説明文を記述
- [ ] プロジェクト情報（期間、クライアント、ツール）を更新
- [ ] プロジェクト概要を記述
- [ ] 制作ポイントを記述
- [ ] 成果を記載

### オプション
- [ ] 実際の画像を追加（推奨）
- [ ] 画像のalt属性を設定
- [ ] SEO用のmeta descriptionを更新

---

## トラブルシューティング

### Q1: 作品が表示されない

**確認事項:**
1. `js/works-data.js` に作品データが追加されているか
2. `index.html` に作品カードが追加されているか
3. `data-work-id` と `id` が一致しているか
4. ブラウザのキャッシュをクリアしたか

---

### Q2: フィルターで表示されない

**確認事項:**
1. `js/works-data.js` の `category` 配列に正しい値が入っているか
2. `index.html` の `data-category` に同じ値が入っているか
3. カテゴリー名のスペルが正しいか（小文字で統一）

**例:**
```javascript
// OK
category: ['web', 'ui']
data-category="web ui"

// NG（不一致）
category: ['web', 'ui']
data-category="Web UI"  // 大文字はNG
```

---

### Q3: 「前の作品」「次の作品」が正しく動作しない

**確認事項:**
1. すべての work-detail ページに以下のスクリプトが読み込まれているか
   ```html
   <script src="js/works-data.js"></script>
   <script src="js/work-detail-navigation.js"></script>
   ```
2. `detailPage` のファイル名が正しいか
3. ブラウザのコンソールにエラーが出ていないか

---

### Q4: 画像が表示されない

**確認事項:**
1. 画像ファイルが `images/` フォルダに配置されているか
2. ファイル名のスペルが正しいか（大文字小文字も区別される）
3. 画像のパスが正しいか
   ```html
   <!-- OK -->
   <img src="images/project.jpg" alt="Project">
   
   <!-- NG -->
   <img src="image/project.jpg" alt="Project">  // フォルダ名が違う
   <img src="images/Project.jpg" alt="Project"> // 大文字小文字が違う
   ```

---

### Q5: ページネーションで正しく表示されない

**確認事項:**
1. 1ページあたり6作品表示される設定
2. 作品が7個以上あれば2ページ目が表示される
3. フィルター適用後の作品数を確認

---

## 📂 ファイル構造

```
portfolio-website/
├── index.html                        (作品一覧を追加)
├── work-detail.html                  (コピー元)
├── work-detail-first.html
├── work-detail-last.html
├── work-detail-new-project.html      (新規作成)
├── css/
│   ├── style.css
│   └── work-detail.css
├── js/
│   ├── main.js
│   ├── works-data.js                 (作品データを追加)
│   └── work-detail-navigation.js
├── images/
│   ├── your-project.jpg              (新規画像)
│   └── ...
└── WORKS_ADDING_GUIDE.md             (このファイル)
```

---

## 🚀 自動的に動作する機能

以下の機能は、上記の手順を正しく実施すれば自動的に動作します：

✅ **カテゴリーフィルタリング** - フィルターボタンで作品を絞り込み  
✅ **ページネーション** - 6作品ごとにページ分割  
✅ **前後の作品ナビゲーション** - フィルターに応じて動的に変化  
✅ **「一覧に戻る」機能** - 元のフィルター状態に戻る  
✅ **アニメーション効果** - フェードイン・ホバー効果

---

## 📝 まとめ

新しい作品を追加する際は、以下の3つのファイルを編集してください：

1. **作品詳細ページ** (`work-detail-xxx.html`) を作成
2. **作品データ** (`js/works-data.js`) に登録
3. **作品一覧** (`index.html`) に追加

この手順に従えば、フィルター・ページネーション・ナビゲーションがすべて自動的に動作します。

---

## 📞 サポート

不明な点や問題が発生した場合は、以下を確認してください：

1. このガイドのトラブルシューティングセクション
2. ブラウザのデベロッパーツール（コンソール）でエラーを確認
3. 既存の作品（`work-detail.html` 等）の実装を参考にする

---

**最終更新日:** 2026-02-22  
**バージョン:** 1.0
