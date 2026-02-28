// カテゴリー定数の一元管理
// この定数を使用することで、スペルミス・不整合を防止できます

/**
 * カテゴリーID定数
 * @constant
 */
const CATEGORIES = {
    ALL: 'all',           // 全て
    WEB: 'web',           // Web Design
    ADS: 'ads',           // Ads/Marketing
    UI: 'ui',             // UI/UX
    BRANDING: 'branding', // Branding
    THUMBNAIL: 'thumbnail' // Thumbnail
};

/**
 * カテゴリー情報配列
 * フィルターボタンやカテゴリータグの表示に使用
 * @constant
 */
const CATEGORY_INFO = [
    {
        id: CATEGORIES.WEB,
        label: 'Web Design',
        description: 'ウェブサイトやランディングページのデザイン'
    },
    {
        id: CATEGORIES.ADS,
        label: 'Ads',
        description: '広告・マーケティング素材のデザイン'
    },
    {
        id: CATEGORIES.UI,
        label: 'UI/UX',
        description: 'アプリケーションのUI/UXデザイン'
    },
    {
        id: CATEGORIES.BRANDING,
        label: 'Branding',
        description: 'ブランディング・ビジュアルアイデンティティ'
    },
    {
        id: CATEGORIES.THUMBNAIL,
        label: 'Thumbnail',
        description: 'サムネイル画像のデザイン'
    }
];

/**
 * カテゴリーラベルを取得
 * @param {string} categoryId - カテゴリーID
 * @returns {string} カテゴリーラベル
 */
function getCategoryLabel(categoryId) {
    const category = CATEGORY_INFO.find(cat => cat.id === categoryId);
    return category ? category.label : categoryId;
}

/**
 * カテゴリーが有効かチェック
 * @param {string} categoryId - カテゴリーID
 * @returns {boolean} 有効なカテゴリーならtrue
 */
function isValidCategory(categoryId) {
    return Object.values(CATEGORIES).includes(categoryId);
}
