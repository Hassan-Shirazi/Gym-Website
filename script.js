     document.addEventListener('DOMContentLoaded', () => {
            gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

            // --- Header Scroll Animation ---
            const header = document.querySelector('.header');
            ScrollTrigger.create({
                start: 'top -80',
                end: 99999,
                toggleClass: { className: 'scrolled', target: header }
            });

            // --- Smooth Scrolling for Nav Links ---
            gsap.utils.toArray('.nav-links a').forEach(link => {
                link.addEventListener('click', e => {
                    e.preventDefault();
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: e.target.getAttribute('href'),
                        ease: 'power3.inOut'
                    });
                });
            });

            // --- Hero Section Animation ---
            gsap.from('.hero-h1', { duration: 1, y: 50, opacity: 0, stagger: 0.2, ease: 'power3.out', delay: 0.2 });
            gsap.from('.hero-p', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 0.8 });
            gsap.from('.hero-btn', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 1 });
            
            // --- 3D Parallax for Hero ---
            gsap.to('#hero', {
                backgroundPosition: '50% 100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // --- General Section Title Animation ---
            gsap.utils.toArray('.section-title').forEach(title => {
                gsap.from(title, {
                    duration: 1,
                    y: 50,
                    opacity: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: title,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                });
            });

            // --- About Section Animation ---
            gsap.from('.about-image', {
                duration: 1.2,
                x: -100,
                opacity: 0,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top 70%',
                    toggleActions: 'play none none none'
                }
            });
            gsap.from('.about-content', {
                duration: 1.2,
                x: 100,
                opacity: 0,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top 70%',
                    toggleActions: 'play none none none'
                }
            });

            // --- Services Card Animation ---
            gsap.from('.service-card', {
                duration: 1,
                y: 100,
                opacity: 0,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#services',
                    start: 'top 70%',
                    toggleActions: 'play none none none'
                }
            });

            // --- Trainer Card Animation ---
            gsap.from('.trainer-card', {
                duration: 1,
                y: 100,
                opacity: 0,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#trainers',
                    start: 'top 70%',
                    toggleActions: 'play none none none'
                }
            });
            
            // --- Testimonial Animation ---
            gsap.from('.testimonial-card', {
                duration: 1,
                x: -100,
                opacity: 0,
                stagger: 0.3,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#testimonials',
                    start: 'top 70%',
                    toggleActions: 'play none none none'
                }
            });

            // --- Contact Form Animation ---
            gsap.from('.contact-form', {
                duration: 1.2,
                y: 100,
                opacity: 0,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '#contact',
                    start: 'top 75%',
                    toggleActions: 'play none none none'
                }
            });

        });