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
