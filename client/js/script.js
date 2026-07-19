const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
        const expanded = navLinks.classList.contains('hidden') ? 'false' : 'true';
        navToggle.setAttribute('aria-expanded', expanded);
    });
}
