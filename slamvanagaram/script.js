// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 1. Intro Animation Sequence
    const tl = gsap.timeline();

    tl.to('.intro-logo', {
        opacity: 1,
        scale: 1.1,
        duration: 1.5,
        ease: "power2.out"
    })
    .to('.intro-logo', {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "power2.in",
        delay: 0.5
    })
    .to('.intro-loader', {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut"
    }, "-=0.2")
    .from('.hero-headline', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.5")
    .from('.hero-subtext', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.7")
    .from('.hero-btn', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8")
    /* .from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=1.0"); */

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // we keep it slightly visible, wait no, let's toggle it properly
            navbar.classList.remove('scrolled');
        }
        
        // Proper toggle fix
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Check initial state
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    // 3. Mobile/Sidebar Menu
    const menuTrigger = document.querySelector('.menu-trigger');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    menuTrigger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 4. Hero Parallax Effect
    gsap.to('.hero-bg', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });



    // 6. Fade Up Elements on Scroll
    const fadeElements = document.querySelectorAll('.section-fade-up');
    fadeElements.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // 7. Service Cards Staggered Animation
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-track',
            start: "top 80%",
            once: true
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)"
    });

    // 8. Alternating Slide Animation for Rate Cards
    const comboGrids = document.querySelectorAll('.combo-grid');
    comboGrids.forEach(grid => {
        const cards = grid.querySelectorAll('.combo-card');
        cards.forEach((card, index) => {
            // Card 1, 3 (index 0, 2) slide from right (x: 150)
            // Card 2, 4 (index 1, 3) slide from left (x: -150)
            const xOffset = (index % 2 === 0) ? 150 : -150;
            
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    once: true
                },
                x: xOffset,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });
        });
    });

    // 9. Feedback Form WhatsApp Submission
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = document.getElementById('feedbackMessage').value;
            if (message.trim() !== '') {
                // Encode the message
                const encodedMessage = encodeURIComponent(message);
                // Open WhatsApp link in new tab to 9600009940
                window.open(`https://wa.me/919600009940?text=${encodedMessage}`, '_blank');
                // Optional: clear the field
                document.getElementById('feedbackMessage').value = '';
            }
        });
    }

});
