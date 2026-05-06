(function () {
    'use strict';

    // Year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Sticky navbar effect
    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const setMenuOpen = (open) => {
        if (!navToggle || !mobileMenu) return;
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenu.hidden = !open;
        document.documentElement.classList.toggle('menu-open', open);
        document.body.classList.toggle('menu-open', open);
    };

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!expanded);
        });

        mobileMenu.addEventListener('click', (e) => {
            const t = e.target;
            if (t && t.dataset && t.dataset.close === 'true') {
                setMenuOpen(false);
            }
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setMenuOpen(false);
        });
    }

    // Smooth scroll for anchor links (extra easing)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.length > 1) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const offset = 80;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            }
        });
    });

    // Reveal on scroll
    const revealTargets = document.querySelectorAll(
        '.section-header, .doc-card, .timeline-item, .feature-list li, .col, .cta-card'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, i * 60);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        });

        revealTargets.forEach(el => observer.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('visible'));
    }

    // Animate stats counters
    const statNums = document.querySelectorAll('.stat-num');
    const animateCounter = (el) => {
        const text = el.textContent;
        const match = text.match(/(\+?)(\d+)(.*)/);
        if (!match) return;
        const prefix = match[1];
        const target = parseInt(match[2], 10);
        const suffix = match[3];
        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(eased * target);
            el.textContent = `${prefix}${value}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = `${prefix}${target}${suffix}`;
        };
        requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window && statNums.length) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNums.forEach(el => statsObserver.observe(el));
    }

    // Subtle parallax for hero plant illustration
    const plant = document.querySelector('.plant-illustration');
    if (plant && window.matchMedia('(min-width: 968px)').matches) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 16;
            const y = (e.clientY / window.innerHeight - 0.5) * 16;
            plant.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
})();
