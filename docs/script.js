// === GoGmail Landing Page – Interactions ===

// 1. Scroll-based nav styling
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// 2. Intersection Observer for scroll-in animations
const animatedEls = document.querySelectorAll('[data-anim]');

if (animatedEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0,
        rootMargin: '0px 0px -20px 0px'
    });

    // Use requestAnimationFrame to ensure layout is complete before observing
    requestAnimationFrame(() => {
        animatedEls.forEach(el => observer.observe(el));
    });
}

// 3. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
