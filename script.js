function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    const target = document.getElementById(pageId);
    
    requestAnimationFrame(() => {
        target.classList.add('active');
    });
}

function switchTab(tabElement) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    
    tabElement.classList.add('active');
    
    const tabName = tabElement.getAttribute('data-tab');
    const panel = document.getElementById('panel-' + tabName);
    
    if (panel) {
        panel.classList.add('active');
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const guidePage = document.getElementById('page-roblox-guide');
        const guidesPage = document.getElementById('page-guides');
        
        if (guidePage.classList.contains('active')) {
            showPage('page-guides');
        } else if (guidesPage.classList.contains('active')) {
            showPage('page-landing');
        }
    }
});
