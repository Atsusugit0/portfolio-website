# Figma レスポンシブプロトタイプ設定ガイド

このサイト用のレスポンシブプロトタイプをFigmaで作成する方法

---

## 🎯 基本設定

### 1. フレームの作成

#### デスクトップ版
1. フレームツール（F）を選択
2. 右パネルで「Desktop」を選択
3. カスタムサイズ: **1400 × 1024** (高さは可変でOK)
4. フレーム名: `Desktop - Home`

#### タブレット版
1. フレームツール（F）を選択
2. 右パネルで「Tablet」を選択または
3. カスタムサイズ: **768 × 1024**
4. フレーム名: `Tablet - Home`

#### モバイル版
1. フレームツール（F）を選択
2. 右パネルで「iPhone 14 Pro」を選択または
3. カスタムサイズ: **375 × 812**
4. フレーム名: `Mobile - Home`

---

## 🔧 Auto Layout（オートレイアウト）設定

Auto Layoutを使うことで、レスポンシブなコンポーネントが作れます。

### ナビゲーションバー

```
設定:
- Direction: Horizontal
- Spacing: 40px (リンク間)
- Padding: 19px 32px
- Resizing: 
  - Horizontal: Fill container
  - Vertical: Hug contents
- Alignment: Space between (ロゴとメニュー)
```

### コンテナ（Container）

```
設定:
- Direction: Vertical
- Max width: 1200px (デスクトップ)
- Max width: 768px (タブレット)
- Max width: 375px (モバイル)
- Padding: 0 20px
- Horizontal: Center (中央寄せ)
```

### About セクション（デスクトップ）

```
設定:
- Direction: Horizontal
- Spacing: 64px
- Padding: 100px 0
- Layout grid: 1fr 2fr (画像:テキスト)
- Resizing: Fill container
```

### About セクション（タブレット/モバイル）

```
設定:
- Direction: Vertical (縦並び)
- Spacing: 48px
- Padding: 60px 0
- Resizing: Fill container
```

### Works グリッド（デスクトップ）

```
設定:
- Layout: Grid
- Columns: 3 (または2)
- Column gap: 40px
- Row gap: 40px
- Padding: 100px 0
```

### Works グリッド（モバイル）

```
設定:
- Direction: Vertical
- Spacing: 32px
- Padding: 60px 0
```

### ボタン

```
設定:
- Direction: Horizontal
- Spacing: 16px (アイコンとテキスト間)
- Padding: 16px 40px
- Resizing: Hug contents
- Corner radius: 50px
```

---

## 📏 Constraints（制約）の設定

各要素に適切な制約を設定します。

### ナビゲーション

```
Constraints:
- Horizontal: Left and Right (横幅いっぱい)
- Vertical: Top (上に固定)
- Fixed position when scrolling: ON
```

### コンテンツブロック

```
Constraints:
- Horizontal: Center (中央寄せ)
- Vertical: Top
- Max width: 1200px
```

### 画像

```
Constraints:
- Horizontal: Scale (比率を保つ)
- Vertical: Scale
- Aspect ratio: 固定
```

### テキスト

```
Constraints:
- Horizontal: Left and Right (横幅に合わせて折り返し)
- Vertical: Top
```

---

## 🎨 コンポーネントのバリアント設定

レスポンシブ対応のコンポーネントを作成します。

### ナビゲーションバー コンポーネント

#### バリアント構成

```
Property: Device
- Desktop (デフォルト)
- Mobile (ハンバーガーメニュー)

Property: State
- Default
- Scrolled (スクロール時)
```

#### Desktop バリアント
- ロゴ + フルメニュー表示
- 横幅: 1400px

#### Mobile バリアント
- ロゴ + ハンバーガーアイコン
- 横幅: 375px
- メニュー非表示（または別フレーム）

### ボタン コンポーネント

#### バリアント構成

```
Property: Type
- Primary
- CTA Primary
- CTA Secondary

Property: State
- Default
- Hover
- Pressed

Property: Size (オプション)
- Desktop
- Mobile
```

### カード（Work Item）コンポーネント

#### バリアント構成

```
Property: Device
- Desktop (350px幅)
- Mobile (画面幅いっぱい)

Property: State
- Default
- Hover
```

---

## 🔄 レスポンシブデザインの作り方

### 方法1: 各デバイスごとに別フレーム作成（推奨）

#### メリット
- 各デバイスのデザインを独立して作成
- プロトタイプの動作確認がしやすい
- デバイス固有の最適化が可能

#### 手順
1. Desktop版を完成させる
2. Desktop版をコピーして Tablet版を作成
3. レイアウトを調整（2カラム→1カラムなど）
4. Tablet版をコピーして Mobile版を作成
5. ハンバーガーメニューなど追加

#### ファイル構成例

```
📄 Home
  📱 Desktop - Home (1400px)
  📱 Tablet - Home (768px)
  📱 Mobile - Home (375px)

📄 Contact
  📱 Desktop - Contact (1400px)
  📱 Tablet - Contact (768px)
  📱 Mobile - Contact (375px)

📄 Work Detail
  📱 Desktop - Work Detail (1400px)
  📱 Tablet - Work Detail (768px)
  📱 Mobile - Work Detail (768px)
```

### 方法2: Auto Layoutで完全レスポンシブ（上級者向け）

#### メリット
- 1つのフレームで複数デバイス対応
- メンテナンスが楽

#### デメリット
- 設定が複雑
- デバイス固有の変更が難しい

---

## 🎬 プロトタイピング設定

### デバイス間遷移

#### Desktop → Mobile 確認

```
設定:
1. Desktop版を選択
2. プロトタイプタブを開く
3. Device: Desktop (Preview as)
4. 別フレームとしてMobile版を用意
5. 「デバイスプレビュー」で両方確認
```

### インタラクション設定

#### ハンバーガーメニュー（Mobile）

```
トリガー: Tap
アクション: Open overlay
オーバーレイ: Mobile Menu (別フレーム)
Position: Top
Close when: Tap outside
```

#### ホバーエフェクト（Desktop）

```
トリガー: While hovering
アクション: Change to (Hoverバリアント)
Animation: Smart animate
Easing: Ease out
Duration: 300ms
```

#### スムーススクロール

```
トリガー: Tap
アクション: Scroll to (セクション)
Animation: Ease in and out
Duration: 500ms
```

#### ページ遷移

```
トリガー: Tap
アクション: Navigate to
Destination: 別ページフレーム
Animation: Move in (左から or 下から)
Duration: 300ms
```

---

## 📱 デバイス別の主な違い

### レイアウト変更

| セクション | Desktop | Tablet | Mobile |
|-----------|---------|--------|--------|
| **Navigation** | フルメニュー | フルメニュー | ハンバーガー |
| **Hero** | 中央寄せ | 中央寄せ | 中央寄せ |
| **About** | 2カラム | 1カラム | 1カラム |
| **Works** | 3カラムグリッド | 2カラムグリッド | 1カラム |
| **Contact Info + Form** | 2カラム | 1カラム | 1カラム |
| **CTA Buttons** | 横並び | 横並び | 縦並び |
| **Work Navigation** | 横3つ並び | 縦並び | 縦並び |

### フォントサイズ変更

| 要素 | Desktop | Tablet | Mobile |
|------|---------|--------|--------|
| **Hero Title** | 64px | 40px | 32px |
| **Section Title** | 48px | 35px | 29px |
| **Body** | 16px | 16px | 16px |
| **CTA Title** | 56px | 40px | 32px |

### スペーシング変更

| 要素 | Desktop | Mobile |
|------|---------|--------|
| **Section Padding** | 100px 0 | 60px 0 |
| **Card Gap** | 40px | 32px |
| **About Image-Text Gap** | 64px | 48px |

---

## 🛠️ 実践手順

### Step 1: コンポーネント作成

1. **共通コンポーネントを作成**
   - ボタン（3種類 × 状態）
   - カード（Desktop/Mobile × 状態）
   - タグ（Skill/Tool）
   - フォーム要素

2. **レイアウトコンポーネントを作成**
   - Navigation（Desktop/Mobile）
   - Footer
   - Section Container

### Step 2: Desktop版デザイン

1. **1400px フレームを作成**
2. **各セクションを配置**
   - Hero
   - About
   - Works
   - CTA
   - Footer
3. **Auto Layoutを適用**
4. **コンポーネントを配置**

### Step 3: Tablet版デザイン

1. **Desktop版を複製**
2. **フレーム幅を768pxに変更**
3. **レイアウト調整**
   - 2カラム→1カラム
   - グリッド列数変更
   - フォントサイズ調整
   - スペーシング調整

### Step 4: Mobile版デザイン

1. **Tablet版を複製**
2. **フレーム幅を375pxに変更**
3. **レイアウト調整**
   - ハンバーガーメニュー追加
   - 縦並びレイアウト
   - ボタン縦並び
   - フォントサイズ調整

### Step 5: プロトタイピング

1. **各フレームをリンク**
   - ナビゲーションリンク
   - ボタンリンク
   - カードリンク

2. **インタラクション設定**
   - ホバー（Desktop）
   - タップ（Mobile）
   - スクロール
   - オーバーレイ（メニュー）

3. **デバイスプレビュー設定**
   - Desktop: Desktop preview
   - Tablet: Tablet preview
   - Mobile: Mobile preview

---

## 💡 便利なTips

### 1. Auto Layoutのショートカット
- `Shift + A`: Auto Layout適用
- `Option + Drag`: スペーシング調整
- `Cmd + Option + K`: コンポーネント作成

### 2. レスポンシブテスト
- プレゼンテーションモード（Cmd + Option + Enter）
- 各デバイスで動作確認
- ブラウザプレビュー機能を使用

### 3. コンポーネント管理
- メインコンポーネントを別ページに整理
- バリアントで状態管理
- 命名規則を統一（例: `Button/Primary/Default`）

### 4. 効率化
- Styles機能でカラー・テキストを管理
- Shared styles で統一性を保つ
- Plugins活用（Content Reel, Unsplashなど）

### 5. プロトタイプの共有
- プロトタイプリンクを生成
- デバイスごとのプレビューURLを共有
- フィードバックコメント機能を活用

---

## 📋 チェックリスト

### デザイン完成前の確認

#### 全体
- [ ] 3デバイス分のフレームを作成
- [ ] カラースタイルを設定
- [ ] テキストスタイルを設定
- [ ] コンポーネントを作成

#### Desktop (1400px)
- [ ] Navigation: フルメニュー表示
- [ ] About: 2カラムレイアウト
- [ ] Works: 3カラムグリッド
- [ ] Contact: 2カラムレイアウト
- [ ] ホバーエフェクト設定

#### Tablet (768px)
- [ ] Navigation: フルメニュー維持
- [ ] About: 1カラムに変更
- [ ] Works: 2カラムグリッド
- [ ] Contact: 1カラムに変更
- [ ] フォントサイズ調整

#### Mobile (375px)
- [ ] Navigation: ハンバーガーメニュー
- [ ] すべて1カラムレイアウト
- [ ] ボタン縦並び
- [ ] フォントサイズ最小化
- [ ] タップエリア十分に確保（44px以上）

#### プロトタイプ
- [ ] ページ間遷移設定
- [ ] スクロールアニメーション
- [ ] ホバーエフェクト（Desktop）
- [ ] タップエフェクト（Mobile）
- [ ] オーバーレイ（メニュー）
- [ ] Smart Animate設定

---

## 🎯 よくある質問

### Q1: 全部のページを3デバイス作らないといけない？
**A**: はい、主要ページ（Home, Contact, Work Detail）は3デバイス分作成することを推奨します。完全なレスポンシブ体験を確認できます。

### Q2: Auto Layoutは必須？
**A**: 必須ではありませんが、使うことで調整が楽になります。特にスペーシングやパディングの管理が簡単です。

### Q3: ホバーエフェクトはMobileにも必要？
**A**: いいえ、Mobileではタップインタラクションのみで十分です。ホバーはDesktop/Tablet用です。

### Q4: 画像は実際のものを使うべき？
**A**: プロトタイプ段階ではプレースホルダーでOKですが、可能なら実際の画像があると完成度が上がります。

### Q5: アニメーションのDurationは？
**A**: 基本は300ms。ページ遷移は300-500ms、オーバーレイは200-300msが適切です。

---

## 🚀 次のステップ

1. **このガイドに従ってFigmaでプロトタイプ作成**
2. **チームメンバーやクライアントにプレビュー共有**
3. **フィードバックを受けて調整**
4. **開発者にハンドオフ（Dev Mode使用）**
5. **実装後の確認とFigmaへの反映**

---

このガイドがあれば、完璧なレスポンシブプロトタイプが作成できます！

**最終更新**: 2026-02-09
**バージョン**: 1.0.0