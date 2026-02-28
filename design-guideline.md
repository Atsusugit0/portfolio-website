# ポートフォリオサイト トンマナガイド
## Figma プロトタイプ制作用

---

## 🎨 カラーパレット

### メインカラー

| 用途 | カラー名 | HEX | RGB | 使用箇所 |
|------|---------|-----|-----|---------|
| **Primary** | ダークグレー | `#2d2d2d` | rgb(45, 45, 45) | ナビゲーション、ボタン、見出し |
| **Secondary** | ライトグレー | `#f5f5f5` | rgb(245, 245, 245) | 背景、カード背景 |
| **Accent** | コーラルレッド | `#ff6b6b` | rgb(255, 107, 107) | アクセント、リンクホバー |
| **Text Dark** | チャコールブラック | `#1a1a1a` | rgb(26, 26, 26) | メインテキスト |
| **Text Light** | ミディアムグレー | `#666666` | rgb(102, 102, 102) | サブテキスト、説明文 |
| **Border** | ライトグレー | `#e0e0e0` | rgb(224, 224, 224) | ボーダー、区切り線 |
| **White** | ホワイト | `#ffffff` | rgb(255, 255, 255) | カード、背景 |

### グラデーションカラー

#### CTAセクション背景
- **Type**: Linear Gradient 135°
- **Color 1**: `#667eea` (紫) - 0%
- **Color 2**: `#764ba2` (ディープパープル) - 100%

#### ヒーローセクション背景
- **Type**: Linear Gradient 135°
- **Color 1**: `#f5f7fa` (ライトブルーグレー) - 0%
- **Color 2**: `#c3cfe2` (ブルーグレー) - 100%

#### 作品詳細メイン画像
- **Type**: Linear Gradient 135°
- **Color 1**: `#667eea` (紫) - 0%
- **Color 2**: `#764ba2` (ディープパープル) - 100%

### テキストグラデーション（特別な箇所）

#### 「マーケティング」部分
- **Type**: Linear Gradient 135°
- **Color 1**: `#2d2d2d` (ダークグレー) - 0%
- **Color 2**: `#5a5a5a` (グレー) - 100%

#### 「デザイン」部分
- **Type**: Linear Gradient 135°
- **Color 1**: `#ff6b6b` (コーラルレッド) - 0%
- **Color 2**: `#ff8e8e` (ライトコーラル) - 100%

---

## 📝 タイポグラフィ

### フォントファミリー

#### 本文フォント
- **Font**: Inter
- **Weight**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi Bold), 700 (Bold)
- **Source**: Google Fonts
- **用途**: ナビゲーション、本文、ボタン、フォーム

#### 見出しフォント
- **Font**: Playfair Display
- **Weight**: 400 (Regular), 500 (Medium), 600 (Semi Bold), 700 (Bold)
- **Source**: Google Fonts
- **用途**: ページタイトル、セクションタイトル、作品タイトル

### フォントサイズ（デスクトップ）

| 要素 | フォント | サイズ | Weight | Line Height |
|------|---------|-------|--------|-------------|
| **Hero タイトル** | Playfair Display | 64px (4rem) | 700 | 1.2 |
| **Hero サブタイトル** | Inter | 24px (1.5rem) | 500 | 1.4 |
| **Hero 説明文** | Inter | 17.6px (1.1rem) | 400 | 1.8 |
| **セクションタイトル** | Playfair Display | 48px (3rem) | 600 | 1.2 |
| **About h3** | Playfair Display | 32px (2rem) | 600 | 1.2 |
| **本文** | Inter | 16px (1rem) | 400 | 1.6 |
| **About 本文** | Inter | 16.8px (1.05rem) | 400 | 1.8 |
| **ナビゲーション** | Inter | 15.2px (0.95rem) | 500 | - |
| **ボタン** | Inter | 16px (1rem) | 500-600 | - |
| **スキルタグ** | Inter | 14.4px (0.9rem) | 500 | - |
| **作品カテゴリ** | Inter | 13.6px (0.85rem) | 500 | - |
| **CTA タイトル** | Playfair Display | 56px (3.5rem) | 700 | 1.2 |
| **CTA ボタン** | Inter | 17.6px (1.1rem) | 600 | - |

### フォントサイズ（タブレット：768px以下）

| 要素 | サイズ |
|------|-------|
| **Hero タイトル** | 40px (2.5rem) |
| **セクションタイトル** | 35.2px (2.2rem) |
| **CTA タイトル** | 40px (2.5rem) |

### フォントサイズ（モバイル：480px以下）

| 要素 | サイズ |
|------|-------|
| **Hero タイトル** | 32px (2rem) |
| **セクションタイトル** | 28.8px (1.8rem) |
| **About h3** | 24px (1.5rem) |
| **CTA タイトル** | 32px (2rem) |

---

## 📐 スペーシング

### パディング

| 要素 | パディング |
|------|----------|
| **Section（縦）** | 100px 0 (デスクトップ) / 60px 0 (モバイル) |
| **Container（横）** | 0 20px |
| **ボタン（Primary）** | 16px 40px |
| **ボタン（CTA）** | 19.2px 48px |
| **スキルタグ** | 9.6px 19.2px |
| **フォーム入力** | 14.4px 20.8px |
| **カード** | 28.8px |
| **ナビゲーション** | 19.2px 32px |

### マージン

| 要素 | マージン |
|------|----------|
| **セクションタイトル下** | 16px |
| **見出し下** | 24px |
| **段落下** | 24px |
| **About コンテンツグリッドギャップ** | 64px |
| **Works グリッドギャップ** | 40px |
| **スキルタグギャップ** | 12.8px |

### グリッドレイアウト

| セクション | グリッド構成 |
|-----------|------------|
| **About（デスクトップ）** | 1fr 2fr (画像:テキスト) |
| **About（タブレット以下）** | 1fr (縦並び) |
| **Works** | repeat(auto-fill, minmax(350px, 1fr)) |
| **Contact（デスクトップ）** | 1fr 1.2fr |
| **Project Info Grid** | repeat(auto-fit, minmax(250px, 1fr)) |

---

## 🎭 UI要素

### ボーダー半径（Border Radius）

| 要素 | 半径 |
|------|------|
| **カード** | 16px-20px |
| **ボタン（Primary）** | 50px (完全な丸み) |
| **入力フィールド** | 8px-10px |
| **スキルタグ** | 25px |
| **画像プレースホルダー** | 20px |
| **ナビゲーションリンク（装飾）** | - |

### シャドウ（Shadow）

| 名称 | 設定 |
|------|------|
| **shadow-sm** | 0 2px 8px rgba(0, 0, 0, 0.08) |
| **shadow-md** | 0 4px 16px rgba(0, 0, 0, 0.12) |
| **shadow-lg** | 0 8px 32px rgba(0, 0, 0, 0.16) |

### トランジション

| 要素 | トランジション |
|------|--------------|
| **標準** | all 0.3s ease |
| **ホバー効果** | transform + box-shadow |

---

## 🔘 コンポーネント

### ボタン

#### Primary ボタン
- **背景**: `#2d2d2d`
- **テキスト**: `#ffffff`
- **パディング**: 16px 40px
- **Border Radius**: 50px
- **Font Weight**: 500
- **Shadow**: shadow-md
- **Hover**: 
  - transform: translateY(-3px)
  - box-shadow: shadow-lg
  - 背景色: `#ff6b6b` (オプション)

#### CTA Primary ボタン
- **背景**: `#ffffff`
- **テキスト**: `#2d2d2d`
- **パディング**: 19.2px 48px
- **Border Radius**: 50px
- **Font Weight**: 600
- **Font Size**: 17.6px
- **Shadow**: 0 8px 30px rgba(0, 0, 0, 0.2)
- **Hover**: 
  - transform: translateY(-5px)
  - box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3)

#### CTA Secondary ボタン
- **背景**: transparent
- **テキスト**: `#ffffff`
- **Border**: 2px solid `#ffffff`
- **パディング**: 19.2px 48px
- **Border Radius**: 50px
- **Font Weight**: 600
- **Hover**: 
  - 背景色: `#ffffff`
  - テキスト: `#2d2d2d`
  - transform: translateY(-5px)

### カード（作品カード）

- **背景**: `#ffffff`
- **Border Radius**: 16px
- **Shadow**: shadow-sm
- **Hover**: 
  - transform: translateY(-10px)
  - box-shadow: shadow-lg
- **画像アスペクト比**: 16:10

### タグ（スキルタグ）

- **背景**: `#f5f5f5`
- **テキスト**: `#2d2d2d`
- **パディング**: 9.6px 19.2px
- **Border Radius**: 25px
- **Font Weight**: 500
- **Font Size**: 14.4px
- **Hover**: 
  - 背景色: `#ff6b6b`
  - テキスト: `#ffffff`
  - transform: translateY(-2px)

### フォーム入力

- **背景**: `#ffffff`
- **Border**: 2px solid `#e0e0e0`
- **Border Radius**: 8px-10px
- **パディング**: 14.4px-16px 19.2px-20.8px
- **Font Size**: 16px
- **Focus**: 
  - Border Color: `#ff6b6b`
  - Box Shadow: 0 0 0 3px rgba(255, 107, 107, 0.1)

### ナビゲーション

- **背景**: rgba(255, 255, 255, 0.95) (半透明)
- **Backdrop Filter**: blur(10px)
- **パディング**: 19.2px 32px
- **Shadow**: shadow-sm
- **Position**: fixed (常に上部に固定)
- **リンクホバー**: 
  - 下線アニメーション (width: 0 → 100%)
  - 下線色: `#ff6b6b`

---

## 🎬 アニメーション

### フェードイン（Fade In Up）

```
From:
- opacity: 0
- translateY(30px)

To:
- opacity: 1
- translateY(0)

Duration: 0.8-1s ease
```

### バウンス（Scroll Indicator）

```
0%, 100%: translateY(0)
50%: translateY(-10px)

Duration: 2s infinite
```

### ホバーエフェクト

- **transform**: translateY(-3px to -10px)
- **box-shadow**: shadow-md → shadow-lg
- **Duration**: 0.3s ease

### ページ遷移

- **scroll-behavior**: smooth

---

## 📱 レスポンシブブレークポイント

| デバイス | 幅 | レイアウト変更 |
|---------|---|--------------|
| **デスクトップ** | 1400px (Figmaフレーム推奨) | 2カラム、フルメニュー |
| **コンテンツ幅** | max-width: 1200px | コンテンツの最大幅（中央寄せ） |
| **ナビゲーション幅** | max-width: 1400px | ナビゲーションの最大幅 |
| **タブレット** | 768px-1023px | 1カラム移行、メニュー維持 |
| **モバイル** | 767px以下 | ハンバーガーメニュー、縦並び |
| **小型モバイル** | 480px以下 | さらにフォントサイズ縮小 |

### Figma推奨フレームサイズ

| デバイス | 推奨幅 | 備考 |
|---------|-------|------|
| **Desktop** | **1400px** | ナビゲーション幅に合わせる（推奨） |
| **Desktop（代替）** | 1200px | コンテンツ幅のみ表示する場合 |
| **Tablet** | **768px** | iPad標準サイズ |
| **Mobile** | **375px** | iPhone標準サイズ |

---

## 🖼️ 画像ガイドライン

### アスペクト比

| 用途 | アスペクト比 | 推奨サイズ |
|------|------------|----------|
| **プロフィール画像** | 1:1 (正方形) | 800×800px |
| **作品サムネイル** | 16:10 | 1600×1000px |
| **作品詳細メイン** | 16:10 | 1200×750px |
| **ギャラリー画像** | 4:3 | 800×600px |

### プレースホルダー背景

- **About画像**: `#f5f5f5` (単色)
- **作品サムネイル**: Linear Gradient 135° (`#667eea` → `#764ba2`)
- **作品詳細メイン**: Linear Gradient 135° (`#667eea` → `#764ba2`)

---

## 🎯 デザインの特徴

### デザインコンセプト

1. **ミニマル＆モダン**
   - シンプルで洗練されたレイアウト
   - 余白を効果的に使用
   - 装飾を最小限に抑える

2. **プロフェッショナル**
   - モノトーンベースの配色
   - 統一感のあるフォント使用
   - 整然としたグリッドシステム

3. **視覚的なアクセント**
   - コーラルレッドをポイントカラーに
   - グラデーションで華やかさを演出
   - ホバーエフェクトでインタラクティブに

### UIパターン

#### カード型デザイン
- 白背景 + 軽いシャドウ
- ホバーで浮き上がる
- 角丸で柔らかい印象

#### グラデーション使用箇所
- CTAセクション背景
- ヒーローセクション背景
- 画像プレースホルダー
- 特別なテキスト装飾

#### インタラクション
- スムーズなトランジション（0.3s）
- translateYによる浮遊感
- シャドウの変化で奥行き表現

---

## 🔧 Figmaでの設定方法

### カラースタイル作成

1. Figmaでカラーパレットを作成
2. それぞれに名前を付ける（Primary, Secondary, Accent, etc.）
3. スタイルとして保存

### テキストスタイル作成

1. Google Fonts プラグインで「Inter」「Playfair Display」をインストール
2. 各見出しレベル・本文用のテキストスタイルを作成
3. 名前例：
   - `H1 / Hero Title`
   - `H2 / Section Title`
   - `Body / Regular`
   - `Button / Primary`

### エフェクトスタイル作成

1. シャドウの3種類（sm, md, lg）をエフェクトスタイルとして保存
2. グラデーションを塗りスタイルとして保存

### コンポーネント作成推奨

- ボタン（Primary, CTA Primary, CTA Secondary）
- カード（Work Item）
- タグ（Skill Tag, Tool Item）
- フォーム入力フィールド
- ナビゲーションバー

---

## 📋 チェックリスト

Figmaプロトタイプ作成時の確認事項：

- [ ] カラーパレットを全て設定
- [ ] テキストスタイルを全て作成
- [ ] シャドウエフェクトを設定
- [ ] グラデーションスタイルを作成
- [ ] ボタンコンポーネント作成
- [ ] カードコンポーネント作成
- [ ] レスポンシブフレーム設定（Desktop/Tablet/Mobile）
- [ ] ホバーステート作成（プロトタイピング用）
- [ ] スムーズトランジション設定（Smart Animate）

---

このガイドに従って制作すれば、Webサイトと完全に一致したプロトタイプが作成できます！

**制作日**: 2026-02-09
**バージョン**: 1.0.0