// teen.js - Logic for Teenlancers page

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const menuDropdown = document.getElementById('menuDropdown');

    // Toggle Dropdown Menu
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isVisible = menuDropdown.style.display === 'block';
        menuDropdown.style.display = isVisible ? 'none' : 'block';
    });

    // Close menu when clicking anywhere else
    document.addEventListener('click', () => {
        menuDropdown.style.display = 'none';
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.premium-nav');
        if (window.scrollY > 50) {
            nav.style.background = "rgba(15, 23, 42, 0.98)";
            nav.style.padding = "15px 5%";
        } else {
            nav.style.background = "rgba(18, 30, 44, 0.95)";
            nav.style.padding = "20px 5%";
        }
    });

    console.log("Teen.html initialized with active state.");
});
