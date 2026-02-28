// ========================================
// Works Data Management
// ========================================

// 作品データの配列
const worksData = [
    {
        id: 'hokkaido-winter-banner',
        title: '冬の北海道 とっておき旅',
        category: [CATEGORIES.ADS],
        categoryLabel: 'Ads',
        description: '北海道旅行のプロモーションバナー',
        detailPage: 'work-detail-banner-sample01.html'
    },
    {
        id: 'fashion-sale-banner',
        title: '秋のファッションセール',
        category: [CATEGORIES.ADS],
        categoryLabel: 'Ads',
        description: '洋服セールのデザインバナー',
        detailPage: 'work-detail-banner-sample02.html'
    },
    {
        id: 'portfolio-prototype',
        title: 'ポートフォリオサイト',
        category: [CATEGORIES.WEB, CATEGORIES.UI],
        categoryLabel: 'Web Design / UI/UX',
        description: 'プロトタイプ',
        detailPage: 'work-detail-portfolio-prototype.html'
    },
    {
        id: 'logo-design',
        title: 'ポートフォリオサイトのロゴデザイン',
        category: [CATEGORIES.WEB, CATEGORIES.BRANDING],
        categoryLabel: 'Web Design / Branding',
        description: 'ロゴ & ファビコン',
        detailPage: 'work-detail-logo-design.html'
    },
    {
        id: 'flyer-design',
        title: 'オンラインスクールのフライヤー',
        category: [CATEGORIES.ADS],
        categoryLabel: 'Ads',
        description: 'オンラインスクールのフライヤーデザイン案',
        detailPage: 'work-detail-flyer-design.html'
    },
    {
        id: 'hinamatsuri-chirashi',
        title: 'ひな祭りのちらし寿司',
        category: [CATEGORIES.ADS],
        categoryLabel: 'Ads',
        description: 'ちらし寿司のフライヤーデザイン',
        detailPage: 'work-detail-hinamatsuri-chirashi.html'
    },
    {
        id: 'youtube-thumbnail',
        title: 'Youtubeのサムネイル',
        category: [CATEGORIES.THUMBNAIL],
        categoryLabel: 'Thumbnail',
        description: '毎日カンタン！エクササイズ',
        detailPage: 'work-detail-youtube-thumbnail.html'
    }
];

// カテゴリーでフィルタリング
function getFilteredWorks(filterCategory = 'all') {
    if (filterCategory === 'all') {
        return worksData;
    }
    return worksData.filter(work => work.category.includes(filterCategory));
}

// 作品IDから作品データを取得
function getWorkById(workId) {
    return worksData.find(work => work.id === workId);
}

// 前の作品を取得
function getPreviousWork(currentWorkId, filterCategory = 'all') {
    const filteredWorks = getFilteredWorks(filterCategory);
    const currentIndex = filteredWorks.findIndex(work => work.id === currentWorkId);
    
    if (currentIndex > 0) {
        return filteredWorks[currentIndex - 1];
    }
    return null;
}

// 次の作品を取得
function getNextWork(currentWorkId, filterCategory = 'all') {
    const filteredWorks = getFilteredWorks(filterCategory);
    const currentIndex = filteredWorks.findIndex(work => work.id === currentWorkId);
    
    if (currentIndex >= 0 && currentIndex < filteredWorks.length - 1) {
        return filteredWorks[currentIndex + 1];
    }
    return null;
}

// 現在のフィルターとページをlocalStorageに保存
function saveNavigationState(filter, page) {
    localStorage.setItem('worksFilter', filter);
    localStorage.setItem('worksPage', page);
}

// localStorageからフィルターとページを取得
function getNavigationState() {
    return {
        filter: localStorage.getItem('worksFilter') || 'all',
        page: parseInt(localStorage.getItem('worksPage')) || 1
    };
}

// 作品IDをlocalStorageに保存
function saveCurrentWork(workId) {
    localStorage.setItem('currentWorkId', workId);
}

// 現在の作品IDを取得
function getCurrentWorkId() {
    return localStorage.getItem('currentWorkId');
}
