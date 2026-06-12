const searchToggle = document.querySelector('.search-toggle');
const searchOverlay = document.querySelector('.search-overlay');
const searchClose = document.querySelector('.search-close');
const searchInput = document.getElementById('searchInput');

function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('active');
    if (searchInput) {
        searchInput.focus();
    }
}

function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('active');
}

if (searchToggle) {
    searchToggle.addEventListener('click', openSearch);
}

if (searchClose) {
    searchClose.addEventListener('click', closeSearch);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeSearch();
    }
});
const hamburger = document.querySelector('.hamburger');
const sidebarMenu = document.getElementById('sidebarMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');

hamburger.addEventListener('click', () => {
    sidebarMenu.classList.add('active');
    overlay.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    sidebarMenu.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    sidebarMenu.classList.remove('active');
    overlay.classList.remove('active');
});
