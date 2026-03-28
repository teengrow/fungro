/**
 * script.js - Funngro Project Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const menuDropdown = document.getElementById('menuDropdown');

    if (menuToggle && menuDropdown) {
        /**
         * Logic: We check the actual calculated style from the browser.
         * If it's none, we show it. This prevents the "double-click" bug.
         */
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const currentDisplay = window.getComputedStyle(menuDropdown).display;
            
            if (currentDisplay === 'none') {
                menuDropdown.style.display = 'block';
            } else {
                menuDropdown.style.display = 'none';
            }
        });

        // Close menu if clicking anywhere outside the navigation area
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target)) {
                menuDropdown.style.display = 'none';
            }
        });
    }
});
