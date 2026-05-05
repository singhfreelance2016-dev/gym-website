/**
 * IRONCORE FITNESS - MAIN JAVASCRIPT
 * Smooth scrolling, animations, navigation, and interactivity
 * Version 2.0 - Fixed Scroll Animations
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ─── DOM Elements ───
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scroll-top');
    const fadeElements = document.querySelectorAll('.fade-in-element');
    const contactForm = document.querySelector('.contact-form');
    
    // ─── Mobile Menu Toggle ───
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
    
    // ─── Close Mobile Menu on Link Click ───
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ─── Close Mobile Menu when clicking outside ───
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // ─── Sticky Navbar on Scroll ───
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Show/Hide scroll to top button
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // ─── Scroll to Top Button ───
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ─── Update Active Nav Link Based on Scroll Position ───
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // ═══════════════════════════════════════════════════
    // FIXED: Scroll Animation (Fade In Elements)
    // Elements now appear EARLIER for smoother experience
    // ═══════════════════════════════════════════════════
    
    // Show first visible elements immediately on page load
    function showInitialElements() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Show elements that are already in view or about to enter
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Run immediately on load
    showInitialElements();
    
    // Optimized scroll handler with requestAnimationFrame
    function checkFadeElements() {
        const windowHeight = window.innerHeight;
        
        fadeElements.forEach(element => {
            // Skip elements already visible
            if (element.classList.contains('visible')) return;
            
            const elementTop = element.getBoundingClientRect().top;
            
            // FIXED: Changed from 0.85 to 0.92 (elements appear earlier)
            // This means elements show when they're 92% into viewport instead of 85%
            // Lower number = earlier appearance
            const triggerPoint = windowHeight * 0.88;
            
            if (elementTop < triggerPoint) {
                element.classList.add('visible');
            }
        });
    }
    
    // Use requestAnimationFrame for smooth performance
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                checkFadeElements();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Check on resize too
    window.addEventListener('resize', function() {
        checkFadeElements();
    });
    
    // ─── Smooth Scroll for All Anchor Links ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ─── Form Submission Feedback ───
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Note: With Netlify, the form will submit normally
            // This is just for user feedback before the page redirects
            
            const submitBtn = this.querySelector('button[type="submit"]');
            
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                
                // Show loading state
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.7';
                submitBtn.style.cursor = 'not-allowed';
                
                // Reset after 5 seconds (in case of issues)
                setTimeout(function() {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.cursor = 'pointer';
                }, 5000);
            }
        });
    }
    
    // ─── Service Card Hover Effect for Mobile ───
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            serviceCards.forEach(c => c.style.transform = '');
            this.style.transform = 'translateY(-5px)';
        }, { passive: true });
    });
    
    // ─── Performance: Lazy Load Images ───
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading - no action needed
        console.log('✅ Native lazy loading supported');
    } else {
        // Fallback for browsers that don't support lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        if (lazyImages.length > 0) {
            const lazyLoadObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        lazyLoadObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '100px 0px' // Load images 100px before they enter viewport
            });
            
            lazyImages.forEach(img => {
                lazyLoadObserver.observe(img);
            });
        }
    }
    
    // ─── Initialize All Animations on Load ───
    // Double-check after a short delay to ensure all visible elements are shown
    setTimeout(function() {
        showInitialElements();
        checkFadeElements();
    }, 300);
    
    // Triple-check after images might have loaded
    window.addEventListener('load', function() {
        showInitialElements();
        checkFadeElements();
    });
    
    // ─── Console Welcome Message ───
    console.log('%c💪 IronCore Fitness %cReady to Transform',
        'font-size: 1.5em; font-weight: bold; color: #ff3d00;',
        'font-size: 1em; color: #fff;');
    console.log('%cScroll animations optimized for smooth experience',
        'color: #00c853; font-size: 0.9em;');
    
});