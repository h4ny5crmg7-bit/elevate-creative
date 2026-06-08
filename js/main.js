/* Elevate Creative — landing page interactions */

(function () {
    'use strict';

    // ---- Year in footer ----
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ---- Nav scroll state ----
    const nav = document.getElementById('nav');
    const onScroll = () => {
        if (window.scrollY > 12) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Mobile nav toggle ----
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            const isOpen = links.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        // Close menu when a link is clicked
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Reveal on scroll ----
    // We skip a CSS opacity-reveal animation entirely. The earlier
    // approach hid elements until the IntersectionObserver fired, but
    // headless screenshot tools (and the kind of static rendering some
    // social previews / SEO crawlers do) never trigger IO, so most of
    // the page looked blank. A short fade-in on body load is enough.
    document.body.classList.add('is-loaded');

    // ---- Contact form ----
    // The form falls back to a mailto: link so it works on a static host
    // with zero backend. To wire up a real backend, replace handleSubmit()
    // with a fetch() to /api/contact or a service like Formspree/Web3Forms.
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form && status) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                name: form.name.value.trim(),
                email: form.email.value.trim(),
                service: form.service.value,
                budget: form.budget.value,
                message: form.message.value.trim()
            };
            if (!data.name || !data.email || !data.service || !data.message) {
                status.textContent = 'Please fill in all required fields.';
                status.className = 'contact__small error';
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                status.textContent = 'Please enter a valid email address.';
                status.className = 'contact__small error';
                return;
            }

            // Build a mailto: link — opens the user's email client pre-filled.
            // Swap to a real POST request if/when you add a backend or service.
            const subject = encodeURIComponent(`New project inquiry — ${data.service}`);
            const body = encodeURIComponent(
                `Name: ${data.name}\n` +
                `Email: ${data.email}\n` +
                `Service: ${data.service}\n` +
                `Budget: ${data.budget || 'Not specified'}\n\n` +
                `Message:\n${data.message}\n`
            );
            const mailto = `mailto:hello@elevatecreative.design?subject=${subject}&body=${body}`;

            status.textContent = 'Opening your email client…';
            status.className = 'contact__small success';
            window.location.href = mailto;

            setTimeout(() => {
                status.textContent = `Thanks ${data.name}! If your email client didn't open, email us at hello@elevatecreative.design.`;
                form.reset();
            }, 1200);
        });
    }

    // ---- Smooth scroll fallback for older browsers ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (id.length > 1) {
                const target = document.querySelector(id);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
})();
