// script.js - Universal JavaScript for all pages
// Handles navigation, animations, form validation, and interactive elements

document.addEventListener('DOMContentLoaded', function() {
    
    // =======================
    // MOBILE NAVIGATION
    // =======================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // =======================
    // SMOOTH SCROLLING
    // =======================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // =======================
    // ACTIVE NAV HIGHLIGHT
    // =======================
    function setActiveNav() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            }
        });
    }

    setActiveNav();
    window.addEventListener('popstate', setActiveNav);

    // =======================
    // ANIMATION ON SCROLL
    // =======================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animate-on-scroll elements
    document.querySelectorAll('.animate-on-scroll, .service-card, .stat-item, .pricing-card, .highlight-item, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(el);
    });

    // =======================
    // HERO SCROLL DOWN ANIMATION
    // =======================
    const scrollDown = document.querySelector('.scroll-down');
    if (scrollDown) {
        scrollDown.addEventListener('click', function() {
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // =======================
    // STATS COUNTER ANIMATION
    // =======================
    function animateStats() {
        const stats = document.querySelectorAll('.stat-item h3');
        
        const animateNumber = (element, target, duration = 2000) => {
            let start = 0;
            const increment = target / (duration / 16);
            
            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    start = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(start) + '+';
            }, 16);
        };

        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            if (!isNaN(target)) {
                observer.observe(stat.parentElement);
                stat.parentElement.addEventListener('animationstart', () => {
                    animateNumber(stat, target);
                });
            }
        });
    }

    // =======================
    // CONTACT FORM HANDLER (for contact.html)
    // =======================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formMessage = document.getElementById('formMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Form validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('error');
                    isValid = false;
                } else {
                    field.classList.remove('error');
                }
            });

            if (!isValid) {
                formMessage.innerHTML = `
                    <div class="error-message">
                        <i class="fas fa-exclamation-circle"></i>
                        Please fill all required fields.
                    </div>
                `;
                return;
            }

            // Simulate submission
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                formMessage.innerHTML = `
                    <div class="success-message">
                        <i class="fas fa-check-circle"></i>
                        Thank you! Your message has been sent successfully. We'll contact you within 24 hours.
                    </div>
                `;
                
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Scroll to success message
                formMessage.scrollIntoView({ behavior: 'smooth' });
            }, 2000);
        });

        // Remove error class on input
        contactForm.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('input', function() {
                this.classList.remove('error');
            });
        });
    }

    // =======================
    // SERVICE BUTTONS (for services.html)
    // =======================
    document.querySelectorAll('a[href="#contact"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Redirect to contact page with hash
            window.location.href = 'contact.html#contact-form';
        });
    });

    // =======================
    // PARALLAX EFFECT FOR HERO
    // =======================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const speed = scrolled * -0.5;
            hero.style.transform = `translateY(${speed}px)`;
        }
    });

    // =======================
    // BACK TO TOP BUTTON
    // =======================
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #d4af37, #ffd700);
        color: #333;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 18px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
    `;
    
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // =======================
    // LOADING ANIMATION
    // =======================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // =======================
    // PREVENT MOBILE MENU ON DESKTOP
    // =======================
    function handleResize() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    window.addEventListener('resize', handleResize);

    // =======================
    // WHATSAPP FLOATING BUTTON (for contact.html)
    // =======================
    if (document.querySelector('.whatsapp')) {
        const whatsappBtn = document.querySelector('.whatsapp');
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://wa.me/919876543210?text=Hi! I%27d like to book an appointment at Lavish Wedding Lounge.', '_blank');
        });
    }

    // =======================
    // COUNTER ANIMATION FOR SERVICES PRICING
    // =======================
    function animatePricingCounters() {
        document.querySelectorAll('.price').forEach(price => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Add pulse animation
                        entry.target.parentElement.classList.add('animate-price');
                    }
                });
            });
            observer.observe(price);
        });
    }

    animatePricingCounters();
    animateStats();

    console.log('🎉 Lavish Wedding Lounge - All scripts loaded successfully!');
});