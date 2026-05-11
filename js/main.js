
/**
 * SMART KIDS SUMMER CAMP 2026 - MARRAKECH
 * Scripts principaux
 */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // HERO SLIDER
    // ============================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoSlide(); prevSlide(); startAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });

    if (slides.length > 0) startAutoSlide();

    // ============================================
    // MOBILE NAVIGATION
    // ============================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ============================================
    // VIDEO PLAYERS
    // ============================================
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');

    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const wrapper = this.closest('.video-wrapper');
            const videoSrc = wrapper.dataset.video;
            const videoType = wrapper.dataset.type || 'youtube';

            let embedHtml = '';

            if (videoType === 'youtube') {
                const videoId = videoSrc.includes('youtube.com') 
                    ? new URL(videoSrc).searchParams.get('v')
                    : videoSrc;
                embedHtml = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
            } else if (videoType === 'mp4') {
                embedHtml = `<video controls autoplay><source src="${videoSrc}" type="video/mp4"></video>`;
            }

            wrapper.innerHTML = embedHtml;
        });
    });

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.why-card, .pack-card, .testimonial-card, .partner-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ============================================
    // FORM VALIDATION
    // ============================================
    const form = document.getElementById('inscription-form');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e53935';

                    setTimeout(() => {
                        field.style.borderColor = '#e2e8f0';
                    }, 3000);
                }
            });

            if (isValid) {
                // Show success message
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Inscription envoyée !';
                btn.style.background = '#34a853';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    form.reset();
                }, 3000);
            }
        });
    }

    // ============================================
    // PACK SELECTION
    // ============================================
    const packButtons = document.querySelectorAll('.pack-btn');

    packButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const packName = this.dataset.pack;
            if (packName) {
                // Store selected pack in localStorage
                localStorage.setItem('selectedPack', packName);

                // Redirect to inscription page
                window.location.href = 'inscription.html';
            }
        });
    });

    // Pre-select pack on inscription page
    const packSelect = document.getElementById('pack-choisi');
    if (packSelect) {
        const selectedPack = localStorage.getItem('selectedPack');
        if (selectedPack) {
            packSelect.value = selectedPack;
            localStorage.removeItem('selectedPack');
        }
    }

    // ============================================
    // PERIOD SELECTION
    // ============================================
    const periodCards = document.querySelectorAll('.period-card');

    periodCards.forEach(card => {
        card.addEventListener('click', function() {
            periodCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });

});

// ============================================
// LAZY LOADING IMAGES
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
