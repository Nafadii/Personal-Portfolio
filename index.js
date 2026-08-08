document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. NAVBAR & THEME TOGGLE
       ========================================== */
    const themeSwitch = document.getElementById('checkbox');
    const htmlElement = document.documentElement;
    const sunIcon = document.querySelector('.sun-icon');

    if (localStorage.getItem('theme') === 'dark') {
        themeSwitch.checked = true;
        htmlElement.classList.add('dark');
        updateIcon(true);
    }

    themeSwitch.addEventListener('change', () => {
        if (themeSwitch.checked) {
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            updateIcon(true);
        } else {
            htmlElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            updateIcon(false);
        }
    });

    function updateIcon(isDark) {
        if (isDark) {
            sunIcon.classList.remove('fa-sun', 'text-warning');
            sunIcon.classList.add('fa-moon', 'text-white');
        } else {
            sunIcon.classList.remove('fa-moon', 'text-white');
            sunIcon.classList.add('fa-sun', 'text-warning');
        }
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItemsList = document.querySelectorAll('.nav-links .nav-link');

    if (mobileMenuBtn && navLinks) {

        function toggleMobileMenu() {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');

            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }

        mobileMenuBtn.addEventListener('click', toggleMobileMenu);

        navItemsList.forEach(item => {
            item.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
        });
    }

    /* ==========================================
       2. PORTFOLIO SECTION
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('d-none');
                    } else {
                        item.classList.add('d-none');
                    }
                });
            });
        });
    }

    /* ==========================================
       3. ACTIVE NAVBAR ON SCROLL
       ========================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (current && item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    /* ==========================================
       4. TESTIMONIALS CAROUSEL
       ========================================== */
    const track = document.getElementById('testi-track');

    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.querySelector('.next-control');
        const prevBtn = document.querySelector('.prev-control');
        const dots = Array.from(document.querySelectorAll('.testi-dot'));

        let currentIndex = 0;

        function getVisibleItems() {
            if (window.innerWidth >= 992) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function updateCarousel() {
            const visibleItems = getVisibleItems();
            const maxIndex = slides.length - visibleItems;

            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            const slideWidth = slides[0].getBoundingClientRect().width;
            const gap = 24;
            const moveAmount = currentIndex * (slideWidth + gap);

            track.style.transform = `translateX(${moveAmount}px)`;

            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        nextBtn.addEventListener('click', () => {
            const visibleItems = getVisibleItems();
            if (currentIndex < slides.length - visibleItems) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const visibleItems = getVisibleItems();
                const maxIndex = slides.length - visibleItems;
                currentIndex = index > maxIndex ? maxIndex : index;
                updateCarousel();
            });
        });

        window.addEventListener('resize', updateCarousel);
        setTimeout(updateCarousel, 100);
    }

    /* ==========================================
       5. SCROLL TO TOP BUTTON
       ========================================== */
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ==========================================
       6. SETTINGS SIDEBAR
       ========================================== */
    const settingsToggleBtn = document.getElementById('settings-toggle');
    const settingsSidebar = document.getElementById('settings-sidebar');
    const closeSettingsBtn = document.getElementById('close-settings');
    const settingsOverlay = document.getElementById('settings-overlay');
    const resetBtn = document.getElementById('reset-settings');

    const themeColors = {
        purple: { primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
        blue: { primary: '#0ea5e9', secondary: '#3b82f6', accent: '#2563eb' },
        green: { primary: '#10b981', secondary: '#22c55e', accent: '#34d399' },
        pink: { primary: '#ec4899', secondary: '#f43f5e', accent: '#fb7185' },
        orange: { primary: '#f97316', secondary: '#f59e0b', accent: '#fbbf24' },
        red: { primary: '#ef4444', secondary: '#dc2626', accent: '#f87171' }
    };

    function toggleSettings() {
        if (settingsSidebar) settingsSidebar.classList.toggle('open');
        if (settingsOverlay) settingsOverlay.classList.toggle('show');
    }

    if (settingsToggleBtn) settingsToggleBtn.addEventListener('click', toggleSettings);
    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', toggleSettings);
    if (settingsOverlay) settingsOverlay.addEventListener('click', toggleSettings);

    const colorBtns = document.querySelectorAll('.color-btn');

    function applyColor(colorKey) {
        const colors = themeColors[colorKey];
        if (!colors) return;

        document.documentElement.style.setProperty('--color-primary', colors.primary);
        document.documentElement.style.setProperty('--color-secondary', colors.secondary);
        document.documentElement.style.setProperty('--color-accent', colors.accent);

        colorBtns.forEach(btn => btn.classList.remove('active'));
        const selectedBtn = document.querySelector(`.color-btn[data-color="${colorKey}"]`);
        if (selectedBtn) selectedBtn.classList.add('active');

        localStorage.setItem('selectedColor', colorKey);
    }

    colorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const colorKey = e.target.getAttribute('data-color');
            applyColor(colorKey);
        });
    });

    const fontCards = document.querySelectorAll('.font-option-card');

    function applyFont(fontFamily) {
        document.documentElement.style.setProperty('--main-font', fontFamily);

        fontCards.forEach(card => card.classList.remove('active'));
        const selectedCard = document.querySelector(`.font-option-card[data-font="${fontFamily}"]`);
        if (selectedCard) selectedCard.classList.add('active');

        localStorage.setItem('selectedFont', fontFamily);
    }

    fontCards.forEach(card => {
        card.addEventListener('click', () => {
            const font = card.getAttribute('data-font');
            applyFont(font);
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            applyColor('purple');
            applyFont('Tajawal, sans-serif');
            localStorage.removeItem('selectedColor');
            localStorage.removeItem('selectedFont');
        });
    }

    const savedColor = localStorage.getItem('selectedColor');
    const savedFont = localStorage.getItem('selectedFont');

    if (savedColor) applyColor(savedColor);
    if (savedFont) applyFont(savedFont);

});