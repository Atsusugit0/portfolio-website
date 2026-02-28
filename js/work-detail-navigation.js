// ========================================
// Work Detail Page Navigation
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Get current work ID from data attribute
    const navigationElement = document.getElementById('workNavigation');
    
    if (!navigationElement) {
        console.warn('Navigation element not found');
        return;
    }
    
    const currentWorkId = navigationElement.dataset.workId;
    
    if (!currentWorkId) {
        console.warn('No work ID specified');
        return;
    }
    
    // Get navigation state from localStorage
    const navState = getNavigationState();
    const currentFilter = navState.filter || 'all';
    
    // Save current work ID
    saveCurrentWork(currentWorkId);
    
    // Get previous and next works based on current filter
    const previousWork = getPreviousWork(currentWorkId, currentFilter);
    const nextWork = getNextWork(currentWorkId, currentFilter);
    
    // Generate navigation HTML
    let navigationHTML = '';
    
    // Previous button
    if (previousWork) {
        navigationHTML += `
            <a href="${previousWork.detailPage}" class="work-nav-button prev" data-work-id="${previousWork.id}">
                <i class="fas fa-arrow-left"></i>
                <div>
                    <span class="nav-label">前の作品</span>
                    <span class="nav-title">${previousWork.title}</span>
                </div>
            </a>
        `;
    } else {
        navigationHTML += '<div class="work-nav-button prev disabled" style="visibility: hidden;"></div>';
    }
    
    // Center button (一覧に戻る)
    navigationHTML += `
        <a href="index.html#works" class="work-nav-button center" id="backToList">
            <i class="fas fa-th"></i>
            <span>一覧に戻る</span>
        </a>
    `;
    
    // Next button
    if (nextWork) {
        navigationHTML += `
            <a href="${nextWork.detailPage}" class="work-nav-button next" data-work-id="${nextWork.id}">
                <div>
                    <span class="nav-label">次の作品</span>
                    <span class="nav-title">${nextWork.title}</span>
                </div>
                <i class="fas fa-arrow-right"></i>
            </a>
        `;
    } else {
        navigationHTML += '<div class="work-nav-button next disabled" style="visibility: hidden;"></div>';
    }
    
    // Insert generated HTML
    navigationElement.innerHTML = navigationHTML;
    
    // Add click handlers to save work ID
    const prevButton = navigationElement.querySelector('.work-nav-button.prev');
    const nextButton = navigationElement.querySelector('.work-nav-button.next');
    const backButton = document.getElementById('backToList');
    
    if (prevButton && previousWork) {
        prevButton.addEventListener('click', () => {
            saveCurrentWork(previousWork.id);
        });
    }
    
    if (nextButton && nextWork) {
        nextButton.addEventListener('click', () => {
            saveCurrentWork(nextWork.id);
        });
    }
    
    if (backButton) {
        backButton.addEventListener('click', () => {
            // Keep the navigation state so user returns to the same filtered view
            saveNavigationState(currentFilter, navState.page);
        });
    }
    
    // Log navigation state for debugging
    console.log('Work Detail Navigation:', {
        currentWorkId,
        currentFilter,
        previousWork: previousWork ? previousWork.title : 'None',
        nextWork: nextWork ? nextWork.title : 'None'
    });
});
