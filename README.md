# Designer Portfolio Website

デザイナー向けのモダンでシンプルな**就職活動用**ポートフォリオサイトです。トレンドを取り入れた洗練されたデザインで、作品を魅力的に展示できます。

## 🎨 プロジェクト概要

このポートフォリオサイトは、デザイナーが就職活動で自身の作品やスキルを効果的にアピールするために設計されています。レスポンシブデザインに対応しており、PC・タブレット・スマートフォンなど、あらゆるデバイスで美しく表示されます。

## ✨ 主な機能

### 実装済み機能

1. **ヒーローセクション**
   - 印象的な自己紹介エリア
   - アニメーション効果付きのタイトル表示
   - スクロールインジケーター

2. **Aboutセクション**
   - プロフィール画像エリア
   - 自己紹介テキスト
   - スキル一覧（タグ形式）
   - 使用ツール一覧

3. **Worksセクション**（ポートフォリオギャラリー）
   - グリッドレイアウトによる作品表示
   - カテゴリフィルター機能（All / Web Design / Branding / UI/UX / Graphic）
   - ホバーエフェクト
   - スムーズなフィルタリングアニメーション
   - 6つのサンプル作品（カスタマイズ可能）

4. **CTAセクション**（お問い合わせへの誘導）
   - 魅力的なグラデーション背景
   - アニメーション付きパターン
   - お問い合わせページへのボタン
   - メール送信ボタン（atsusugi90@gmail.com）
   - レスポンシブデザイン対応

5. **Contactページ**（独立ページ：contact.html）
   - **Formspree連携済み**（実際にメール送信可能）
   - 詳細なお問い合わせフォーム
   - 名前、会社名、メール、電話番号の入力フィールド
   - 件名とご予算の選択（ドロップダウン）
   - メッセージ入力エリア（文字数カウンター付き）
   - プライバシーポリシー同意チェックボックス
   - リアルタイムフォームバリデーション
   - 電話番号の自動フォーマット
   - **実際にメールが送信される（Formspree経由）**
   - 送信中インジケーター表示
   - メール・電話番号・所在地の表示
   - SNSリンク（Instagram / Twitter / Behance / Dribbble / LinkedIn）
   - レスポンシブデザイン対応

6. **ナビゲーション**
   - 固定ヘッダー（スクロール時に影が追加）
   - スムーススクロール機能
   - アクティブリンクのハイライト
   - レスポンシブメニュー（モバイル対応）

7. **アニメーション効果**
   - スクロール時のフェードインアニメーション
   - ホバーエフェクト
   - スムーズなトランジション

## 🎯 現在の機能ページ構成

```
/index.html (メインページ - LP形式)
├── Hero Section (トップビュー)
├── #about (自己紹介セクション)
├── #works (作品ギャラリーセクション)
└── CTA Section (お問い合わせへの誘導セクション)

/work-detail.html (作品詳細ページ - テンプレート)
└── 作品の詳細情報、画像ギャラリー、成果など

/contact.html (お問い合わせページ - 独立ページ)
└── Contact Form (詳細なお問い合わせフォーム)
```

## 📁 ファイル構造

```
portfolio-website/
├── index.html          # メインHTMLファイル（LP形式）
├── work-detail.html    # 作品詳細ページ（テンプレート）
├── contact.html        # お問い合わせページ（独立ページ）
├── css/
│   ├── style.css       # 共通スタイルシート（レスポンシブ対応）
│   ├── work-detail.css # 作品詳細ページ専用スタイル
│   └── contact.css     # Contactページ専用スタイル
├── js/
│   ├── main.js         # メインJavaScript（インタラクション機能）
│   └── contact.js      # Contactページ専用JavaScript
└── README.md           # プロジェクト説明書
```

## 🎨 デザイン特徴

- **カラースキーム**: モノトーンベースにアクセントカラー（赤系）
- **フォント**: 
  - `Inter` - 本文用（Google Fonts）
  - `Playfair Display` - 見出し用（Google Fonts）
- **レイアウト**: モダンなグリッドレイアウト
- **アニメーション**: スムーズでエレガントな動き
- **レスポンシブ**: すべてのデバイスに最適化

## 🚀 カスタマイズ方法

### 1. 基本情報の変更

`index.html` と `contact.html` を編集して、以下の情報を更新してください：

**index.html:**
```html
<!-- 名前と肩書き -->
<span class="hero-name">Your Name</span>  <!-- ここに名前を入力 -->
<p class="hero-subtitle">Creative Designer</p>  <!-- 肩書きを変更 -->
```

**contact.html:**
```html
<!-- 連絡先情報 -->
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="tel:+81-00-0000-0000">+81-00-0000-0000</a>
<p>東京都, 日本</p>  <!-- 所在地を変更 -->
```

### 2. 作品の追加・変更

**index.html で作品を追加:**

```html
<!-- 新しい作品を追加（リンク付き） -->
<a href="work-detail-new.html" class="work-item" data-category="web">
    <div class="work-image">
        <img src="images/new-work.jpg" alt="新しい作品">
    </div>
    <div class="work-info">
        <h3 class="work-title">新しい作品タイトル</h3>
        <p class="work-category">Web Design</p>
        <p class="work-description">作品の説明文</p>
    </div>
</a>
```

**作品詳細ページを作成:**

1. `work-detail.html` をコピーして `work-detail-new.html` を作成
2. タイトル、説明文、画像を編集
3. プロジェクト情報（期間、クライアント、ツールなど）を更新
4. **前後の作品ナビゲーションを設定**

**ナビゲーションの設定方法:**

```html
<!-- 前後の作品がある場合（中間の作品） -->
<div class="work-navigation">
    <a href="work-detail-prev.html" class="work-nav-button prev">
        <i class="fas fa-arrow-left"></i>
        <div>
            <span class="nav-label">前の作品</span>
            <span class="nav-title">前の作品名</span>
        </div>
    </a>
    
    <a href="index.html#works" class="work-nav-button center">
        <i class="fas fa-th"></i>
        <span>一覧に戻る</span>
    </a>
    
    <a href="work-detail-next.html" class="work-nav-button next">
        <div>
            <span class="nav-label">次の作品</span>
            <span class="nav-title">次の作品名</span>
        </div>
        <i class="fas fa-arrow-right"></i>
    </a>
</div>

<!-- 最初の作品（前の作品がない場合） -->
<div class="work-navigation">
    <!-- 前の作品のリンクは削除 -->
    
    <a href="index.html#works" class="work-nav-button center">
        <i class="fas fa-th"></i>
        <span>一覧に戻る</span>
    </a>
    
    <a href="work-detail-next.html" class="work-nav-button next">
        <div>
            <span class="nav-label">次の作品</span>
            <span class="nav-title">次の作品名</span>
        </div>
        <i class="fas fa-arrow-right"></i>
    </a>
</div>

<!-- 最後の作品（次の作品がない場合） -->
<div class="work-navigation">
    <a href="work-detail-prev.html" class="work-nav-button prev">
        <i class="fas fa-arrow-left"></i>
        <div>
            <span class="nav-label">前の作品</span>
            <span class="nav-title">前の作品名</span>
        </div>
    </a>
    
    <a href="index.html#works" class="work-nav-button center">
        <i class="fas fa-th"></i>
        <span>一覧に戻る</span>
    </a>
    
    <!-- 次の作品のリンクは削除 -->
</div>
```

### 3. 画像の追加

現在は画像プレースホルダーを使用していますが、実際の画像に置き換えることができます：

```html
<!-- プレースホルダーを削除して画像に置き換え -->
<div class="work-image">
    <img src="path/to/your/image.jpg" alt="作品名">
</div>
```

### 4. カラースキームの変更

`css/style.css` のCSS変数を編集してカラーを変更できます：

```css
:root {
    --primary-color: #2d2d2d;      /* メインカラー */
    --accent-color: #ff6b6b;        /* アクセントカラー */
    --text-dark: #1a1a1a;          /* テキスト（濃） */
    --text-light: #666666;          /* テキスト（薄） */
}
```

### 5. SNSリンクの更新

`contact.html` でSNSリンクを更新できます：

```html
<a href="https://instagram.com/yourname" class="social-link">
    <i class="fab fa-instagram"></i>
</a>
```

## 📧 お問い合わせ機能について

**Formspree連携済み** - フォームから送信されたメッセージは **atsusugi90@gmail.com** に届きます。

### 受信メールの確認方法

1. Formspreeダッシュボード（https://formspree.io/forms）にログイン
2. 送信されたメッセージを確認
3. 登録メールアドレス（Gmail）にも通知が届きます

### 送信されるデータ

- お名前
- 会社名
- メールアドレス
- 電話番号
- 件名
- ご予算
- メッセージ本文

## 📱 レスポンシブ対応

以下のブレークポイントに対応しています：

- **デスクトップ**: 1024px以上
- **タブレット**: 768px - 1023px
- **モバイル**: 767px以下

## 🔧 今後の拡張案

### 未実装の機能（オプション）

1. **作品詳細モーダル**
   - 作品クリック時にポップアップで詳細表示
   - 複数画像のスライドショー機能

2. **ダークモード**
   - テーマ切り替えボタンの追加
   - ライト/ダークモードの実装

3. **多言語対応**
   - 日本語/英語の切り替え機能

4. **お問い合わせフォームの実装**
   - バックエンド連携（FormspreeやEmailJS等）
   - 実際のメール送信機能

5. **ブログセクション**
   - 制作過程や考え方を発信

6. **アニメーション強化**
   - パララックス効果
   - より高度なスクロールアニメーション

7. **SEO最適化**
   - メタタグの追加
   - OGP設定
   - 構造化データの実装

## 🎯 推奨される次のステップ

1. **コンテンツの充実**
   - 実際のプロフィール写真に置き換え
   - 作品画像の追加
   - テキストのパーソナライズ

2. **作品の追加**
   - より多くのプロジェクトを追加
   - 各作品の詳細説明を充実

3. **お問い合わせ機能の実装**
   - FormspreeやEmailJS等のサービスと連携
   - 実際にメールが送信できるように設定

4. **パフォーマンス最適化**
   - 画像の最適化（WebP形式の使用など）
   - 遅延読み込みの実装

5. **公開準備**
   - ドメインの取得
   - ホスティングサービスへのデプロイ
   - Google Analyticsの設定

## 📝 使用技術

- **HTML5**: セマンティックなマークアップ
- **CSS3**: 
  - Flexbox & Grid Layout
  - CSS Variables
  - Animations & Transitions
  - レスポンシブデザイン
- **JavaScript**: 
  - Vanilla JS（ライブラリ不要）
  - Intersection Observer API
  - スムーススクロール
  - フィルタリング機能
- **外部リソース**:
  - Google Fonts（Inter, Playfair Display）
  - Font Awesome 6.4.0（アイコン）

## 🌐 デプロイ方法

このポートフォリオサイトを公開したい場合は、**Publishタブ**から簡単にデプロイできます。

1. エディタ上部の「Publish」タブをクリック
2. 公開ボタンを押すだけで自動的にデプロイ
3. 生成されたURLで世界中に公開

## 💡 Tips

- 作品画像は **16:10** のアスペクト比が推奨されます
- プロフィール画像は **正方形（1:1）** が最適です
- カラースキームは3-4色程度に抑えると統一感が出ます
- テキストは簡潔に、視覚的な要素を重視しましょう

## 📄 ライセンス

このテンプレートは自由にカスタマイズしてご使用いただけます。

---

**制作**: 2026年
**バージョン**: 1.0.0