// GSAP Setup and Plugins
gsap.registerPlugin(ScrollTrigger);

// Global variables for state management
let isLoading = true;
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;
let animationId = null;

// Loading Animation
function initLoadingAnimation() {
    const loadingBar = document.querySelector('.loading-bar');
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Animate loading bar
    gsap.to(loadingBar, {
        width: '100%',
        duration: 2,
        ease: "power2.inOut",
        onComplete: () => {
            // Hide loading screen
            gsap.to(loadingScreen, {
                opacity: 0,
                duration: 0.5,
                onComplete: () => {
                    loadingScreen.style.display = 'none';
                    isLoading = false;
                    initMainAnimations();
                }
            });
        }
    });
}

// Main animations initialization
function initMainAnimations() {
    initNavigation();
    initHeroAnimations();
    initScrollTriggerAnimations();
    initInteractiveElements();
    initMagneticCursor();
    initFormAnimations();
    initParallaxEffects();
    initPortfolioAnimations();
    initServiceAnimations();
    initTeamAnimations();
}

// Navigation animations
function initNavigation() {
    const nav = document.querySelector('.nav');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Slide navigation down
    gsap.to(nav, {
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
    });
    
    // Mobile menu toggle
    let menuOpen = false;
    navToggle.addEventListener('click', () => {
        menuOpen = !menuOpen;
        
        if (menuOpen) {
            navMenu.classList.add('active');
            gsap.to('.hamburger-line', {
                rotation: (i) => i === 0 ? 45 : i === 1 ? 0 : -45,
                y: (i) => i === 0 ? 6 : i === 1 ? 0 : -6,
                opacity: (i) => i === 1 ? 0 : 1,
                duration: 0.3,
                ease: "power2.inOut"
            });
        } else {
            navMenu.classList.remove('active');
            gsap.to('.hamburger-line', {
                rotation: 0,
                y: 0,
                opacity: 1,
                duration: 0.3,
                ease: "power2.inOut"
            });
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    scrollTo: targetSection.offsetTop - 80,
                    duration: 1,
                    ease: "power2.inOut"
                });
            }
            
            // Close mobile menu if open
            if (menuOpen) {
                navToggle.click();
            }
        });
    });
}

// Hero section animations
function initHeroAnimations() {
    // Animate floating elements
    gsap.to('.floating-element', {
        y: (i) => -20 - (i * 10),
        rotation: (i) => i * 15,
        duration: 3,
        ease: "power2.out",
        stagger: 0.2,
        repeat: -1,
        yoyo: true
    });
    
    // Animate gradient orbs with more dynamic movement
    gsap.to('.gradient-orb', {
        rotation: 360,
        duration: 25,
        ease: "none",
        repeat: -1
    });
    
    // Create more complex orbital movement
    gsap.to('.orb-1', {
        motionPath: {
            path: "M0,0 Q100,80 0,160 Q-100,80 0,0",
            autoRotate: false
        },
        duration: 15,
        ease: "none",
        repeat: -1
    });
    
    gsap.to('.orb-2', {
        motionPath: {
            path: "M0,0 Q-80,100 -160,0 Q-80,-100 0,0",
            autoRotate: false
        },
        duration: 20,
        ease: "none",
        repeat: -1
    });
    
    gsap.to('.orb-3', {
        motionPath: {
            path: "M0,0 Q60,-60 120,0 Q60,60 0,0",
            autoRotate: false
        },
        duration: 12,
        ease: "none",
        repeat: -1
    });
    
    // Hero text animations
    const timeline = gsap.timeline();
    
    timeline
        .to('.word', {
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.1
        })
        .to('.subtitle-line', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1
        }, '-=0.5')
        .to('.hero-description', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        }, '-=0.3')
        .to('.hero-cta .btn', {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1
        }, '-=0.2')
        .to('.scroll-indicator', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out"
        }, '-=0.1');
}

// ScrollTrigger animations
function initScrollTriggerAnimations() {
    // Section title animations
    gsap.utils.toArray('.title-word').forEach((word, i) => {
        gsap.to(word, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: word,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.1
        });
    });
    
    // Stats animation (updated from feature cards)
    gsap.utils.toArray('.stat-item').forEach((item, i) => {
        gsap.fromTo(item, {
            y: 60,
            opacity: 0,
            scale: 0.8
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.15
        });
    });
    
    // Portfolio section horizontal scroll
    const portfolioSection = document.querySelector('.portfolio');
    const portfolioGrid = document.querySelector('.portfolio-grid');
    
    if (window.innerWidth > 768 && portfolioGrid) {
        gsap.to(portfolioGrid, {
            x: () => -(portfolioGrid.scrollWidth - window.innerWidth + 200),
            ease: "none",
            scrollTrigger: {
                trigger: portfolioSection,
                pin: true,
                scrub: 1,
                end: () => `+=${portfolioGrid.scrollWidth - window.innerWidth + 200}`,
                anticipatePin: 1
            }
        });
    }
    
    // Enhanced stats animation with counter
    gsap.utils.toArray('.stat-item').forEach((item, i) => {
        const number = item.querySelector('.stat-number');
        const progressBar = item.querySelector('.progress-bar');
        const target = parseFloat(number.dataset.target);
        
        ScrollTrigger.create({
            trigger: item,
            start: "top 80%",
            onEnter: () => {
                // Animate number counter with typewriter effect
                gsap.to({ value: 0 }, {
                    value: target,
                    duration: 2.5,
                    ease: "power2.out",
                    onUpdate: function() {
                        const current = this.targets()[0].value;
                        if (target % 1 === 0) {
                            number.textContent = Math.round(current);
                        } else {
                            number.textContent = current.toFixed(1);
                        }
                        
                        // Add suffix for specific stats
                        const label = item.querySelector('.stat-label').textContent;
                        if (label.includes('Projects') || label.includes('Launched')) {
                            number.textContent += '+';
                        } else if (label.includes('Satisfaction')) {
                            number.textContent += '%';
                        } else if (label.includes('Awards')) {
                            number.textContent += '+';
                        } else if (label.includes('Members')) {
                            // No suffix for team members
                        }
                    },
                    onComplete: () => {
                        // Add a subtle pulse effect when complete
                        gsap.fromTo(number, 
                            { scale: 1 },
                            { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.inOut" }
                        );
                    }
                });
                
                // Animate progress bar with elastic effect
                gsap.to(progressBar, {
                    width: '100%',
                    duration: 2,
                    ease: "elastic.out(1, 0.5)",
                    delay: 0.3
                });
            }
        });
    });
    
    // General scroll animations for other elements
    gsap.utils.toArray('.contact-method, .contact-form, .service-card, .team-member').forEach((element, i) => {
        gsap.fromTo(element, {
            y: 40,
            opacity: 0,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.1
        });
    });
}

// Interactive elements
function initInteractiveElements() {
    // Button ripple effect
    document.querySelectorAll('.ripple-effect').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            gsap.set(ripple, {
                width: size,
                height: size,
                x: x,
                y: y,
                scale: 0,
                opacity: 1
            });
            
            gsap.to(ripple, {
                scale: 1,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    });
    
    // Service card hover effects
    document.querySelectorAll('.service-card').forEach(card => {
        const hoverEffect = card.querySelector('.service-hover-effect');
        const bgColor = card.dataset.bg;
        
        if (hoverEffect && bgColor) {
            hoverEffect.style.background = bgColor;
        }
        
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -8,
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Navigation link hover effects
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                scale: 1.05,
                duration: 0.2,
                ease: "power2.out"
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
            });
        });
    });
}

// Magnetic cursor effect
function initMagneticCursor() {
    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    // Create cursor elements
    const cursor = document.createElement('div');
    const cursorFollower = document.createElement('div');
    cursor.className = 'cursor';
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);
    
    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor
    function animateCursor() {
        // Smooth cursor movement
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        
        // Smooth follower movement
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.transform = `translate3d(${cursorX - 10}px, ${cursorY - 10}px, 0)`;
        cursorFollower.style.transform = `translate3d(${followerX - 20}px, ${followerY - 20}px, 0)`;
        
        animationId = requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Magnetic effect for interactive elements
    const magneticElements = document.querySelectorAll('.btn, .project-card, .service-card, .team-member, .nav-link');
    
    magneticElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 1.5,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(cursorFollower, {
                scale: 0.8,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(cursorFollower, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) * 0.3;
            const deltaY = (e.clientY - centerY) * 0.3;
            
            gsap.to(el, {
                x: deltaX,
                y: deltaY,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// Form animations
function initFormAnimations() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        const focusLine = input.nextElementSibling;
        
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.2,
                ease: "power2.out"
            });
            
            if (focusLine && focusLine.classList.contains('input-focus-line')) {
                gsap.to(focusLine, {
                    width: '100%',
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
        
        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
            });
            
            if (focusLine && focusLine.classList.contains('input-focus-line')) {
                gsap.to(focusLine, {
                    width: '0%',
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        
        // Animate button
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            ease: "power2.out",
            onComplete: () => {
                submitBtn.querySelector('.btn-text').textContent = 'Sending...';
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.querySelector('.btn-text').textContent = 'Sent! ✓';
                    
                    setTimeout(() => {
                        submitBtn.querySelector('.btn-text').textContent = originalText;
                        gsap.to(submitBtn, {
                            scale: 1,
                            duration: 0.2,
                            ease: "power2.out"
                        });
                        
                        // Reset form
                        contactForm.reset();
                    }, 2000);
                }, 1500);
            }
        });
    });
}

// Parallax effects
function initParallaxEffects() {
    // Parallax for floating elements
    gsap.utils.toArray('.floating-element').forEach((element, i) => {
        gsap.to(element, {
            y: (i + 1) * -100,
            ease: "none",
            scrollTrigger: {
                trigger: '.hero',
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });
    });
    
    // Parallax for gradient orbs
    gsap.utils.toArray('.gradient-orb').forEach((orb, i) => {
        gsap.to(orb, {
            y: (i + 1) * -50,
            rotation: (i + 1) * 180,
            ease: "none",
            scrollTrigger: {
                trigger: '.hero',
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });
    });
}

// Smooth scrolling enhancement
function initSmoothScrolling() {
    // Only on desktop for performance
    if (window.innerWidth > 768) {
        gsap.registerPlugin(ScrollToPlugin);
        
        // Smooth scroll to top on page load
        window.addEventListener('beforeunload', () => {
            window.scrollTo(0, 0);
        });
    }
}

// Performance optimizations
function optimizePerformance() {
    // Throttle scroll events
    let ticking = false;
    
    function updateAnimations() {
        // Update any scroll-based animations here
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    });
    
    // Reduce animations on mobile for better performance
    if (window.innerWidth <= 768) {
        gsap.globalTimeline.timeScale(0.8);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLoadingAnimation();
    initSmoothScrolling();
    optimizePerformance();
});

// Handle resize events
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Portfolio animations
function initPortfolioAnimations() {
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.fromTo(card, {
            y: 60,
            opacity: 0,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: card,
                start: "left 80%",
                toggleActions: "play none none reverse",
                horizontal: window.innerWidth > 768
            },
            delay: i * 0.2
        });
    });
}

// Service animations
function initServiceAnimations() {
    gsap.utils.toArray('.service-card').forEach((card, i) => {
        // Staggered reveal animation
        gsap.fromTo(card, {
            y: 80,
            opacity: 0,
            rotationY: -15
        }, {
            y: 0,
            opacity: 1,
            rotationY: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.15
        });
    });
}

// Team animations
function initTeamAnimations() {
    gsap.utils.toArray('.team-member').forEach((member, i) => {
        const avatar = member.querySelector('.member-avatar');
        
        // Reveal animation
        gsap.fromTo(member, {
            y: 60,
            opacity: 0,
            scale: 0.8
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: member,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.2
        });
        
        // Avatar hover animation
        member.addEventListener('mouseenter', () => {
            gsap.to(avatar, {
                rotation: 360,
                scale: 1.1,
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        member.addEventListener('mouseleave', () => {
            gsap.to(avatar, {
                rotation: 0,
                scale: 1,
                duration: 0.4,
                ease: "power2.out"
            });
        });
    });
}

// Handle visibility change (for performance)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
    } else {
        gsap.globalTimeline.resume();
        if (!animationId) {
            initMagneticCursor();
        }
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Animation error:', e.error);
});

// Clean up cursor on page unload
window.addEventListener('beforeunload', () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
});

// Export for debugging (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initMainAnimations,
        initHeroAnimations,
        initScrollTriggerAnimations,
        initMagneticCursor,
        initPortfolioAnimations,
        initServiceAnimations,
        initTeamAnimations
    };
}