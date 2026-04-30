document.addEventListener('DOMContentLoaded', () => {
    /* ── Mobile Menu (Drawer) ── */
    const burger = document.getElementById('burger');
    const drawer = document.getElementById('drawer');
    const navLinks = drawer.querySelectorAll('a');

    function closeMenu() {
        burger.classList.remove('open');
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (burger && drawer) {
        burger.addEventListener('click', () => {
            const isOpen = drawer.classList.contains('open');
            if (isOpen) {
                closeMenu();
            } else {
                burger.classList.add('open');
                drawer.classList.add('open');
                burger.setAttribute('aria-expanded', 'true');
                drawer.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', (e) => {
            if (!burger.contains(e.target) && !drawer.contains(e.target) && drawer.classList.contains('open')) {
                closeMenu();
            }
        });
    }

    /* ── Scroll Reveal Observer ── */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                // Opcional: remover a observação após revelar (unobserve)
                // revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ── Stat Counters ── */
    const statElements = document.querySelectorAll('[data-target]');
    
    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        if (isNaN(target)) return;
        
        let startTimestamp = null;
        const duration = 1500; // 1.5s

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(easeProgress * target) + suffix;
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                el.textContent = target + suffix;
            }
        };
        window.requestAnimationFrame(step);
    }

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statElements.forEach(animateCounter);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    /* ── Navbar Shadow on Scroll ── */
    const nav = document.getElementById('mainNav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
            } else {
                nav.style.boxShadow = 'none';
            }
        }, { passive: true });
    }
});
