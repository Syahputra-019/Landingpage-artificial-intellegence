document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menu-toggle');
    const navbarNav = document.getElementById('navbarNav');
    // AMBIL GRUP TOMBOL
    const menuButtons = document.getElementById('menu-buttons');

    if (menuToggle && navbarNav && menuButtons) {
        menuToggle.addEventListener('click', () => {
            // TOGGLE KEDUANYA
            navbarNav.classList.toggle('hidden');
            menuButtons.classList.toggle('hidden');
        });
    }
});