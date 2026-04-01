document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // split types
    const textToSplit = document.querySelectorAll('.split-text');
    textToSplit.forEach(text => {
        new SplitType(text, { types: 'words, chars' });
    });

    // 3. Preloader & Entrance Animation
    const preloaderProgress = document.querySelector('.preloader-progress');
    let progress = 0;

    // Fake loading progress
    const progressInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 10) + 5;
        if (progress > 100) progress = 100;
        preloaderProgress.innerText = `${progress}%`;

        if (progress === 100) {
            clearInterval(progressInterval);
            initEntranceAnimation();
        }
    }, 100);

    function initEntranceAnimation() {
        const tl = gsap.timeline();

        // Animate preloader out
        tl.to('.preloader-text', {
            y: '0%',
            duration: 1,
            ease: 'power4.out'
        })
            .to('.preloader-progress', {
                opacity: 0,
                duration: 0.5
            }, "-=0.5")
            .to('.preloader', {
                yPercent: -100,
                duration: 1.2,
                ease: 'power4.inOut'
            }, "+=0.5")
            // Animate Hero Content
            .to('.hero-title', {
                y: '0%',
                duration: 1.2,
                stagger: 0.1,
                ease: 'power4.out'
            }, "-=0.5")
            .to('.hero-bg img', {
                scale: 1,
                duration: 1.5,
                ease: 'power2.out'
            }, "-=1.5")
            .to('.hero-subtitle', {
                opacity: 1,
                duration: 1,
                ease: 'power2.out'
            }, "-=1")
            .to('.navbar', {
                opacity: 1,
                y: 0,
                duration: 1
            }, "-=1")
            .to('.scroll-indicator', {
                opacity: 1,
                duration: 1
            }, "-=0.5");
    }

    // 4. Scroll Animations

    // Hero image parallax
    gsap.to('.hero-bg img', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // About Text Highlight reveal
    const aboutChars = document.querySelectorAll('.about-text .char');
    gsap.to(aboutChars, {
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            end: 'top 20%',
            scrub: true
        }
    });

    // About Details Fade up
    gsap.utils.toArray('.fade-up').forEach(item => {
        gsap.from(item, {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
            }
        });
    });

    // Spaces Parallax and Reveal
    gsap.utils.toArray('.space-card').forEach(card => {
        const imgWrap = card.querySelector('.space-img-wrapper');
        const img = card.querySelector('img');
        const info = card.querySelector('.space-info');
        const speed = imgWrap.dataset.speed;

        // Image Parallax
        gsap.to(img, {
            yPercent: 20 * speed,
            ease: 'none',
            scrollTrigger: {
                trigger: imgWrap,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        // Info Reveal
        gsap.to(info, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 60%',
            }
        });
    });

    // CTA Text Split reveal
    const ctaChars = document.querySelectorAll('.cta-heading .char');
    gsap.from(ctaChars, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.02,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 70%'
        }
    });



});
