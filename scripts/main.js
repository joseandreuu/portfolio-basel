document.addEventListener('DOMContentLoaded', () => {
    // 0. Preloader Logic
    const preloader = document.getElementById('preloader');
    const loadProg = document.getElementById('load-prog');
    const loadText = document.getElementById('load-text');
    
    if (preloader) {
        let prog = 0;
        const int = setInterval(() => {
            prog += Math.random() * 15;
            if (prog > 100) prog = 100;
            loadProg.style.width = prog + '%';
            loadText.innerText = Math.floor(prog) + '%';
            
            if (prog === 100) {
                clearInterval(int);
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => preloader.style.display = 'none', 800);
                    initGSAPReveals(); // Initialize reveals after load
                }, 500);
            }
        }, 100);
    } else {
        initGSAPReveals();
    }

    // 1. Lenis Smooth Scroll Setup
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

    // 2. Custom Cursor
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    const hoverElements = document.querySelectorAll('[data-hover="true"], a, button, .project-card');

    document.addEventListener('mousemove', (e) => {
        // Dot follows instantly
        cursorDot.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
        
        // Ring follows with slight delay (handled by GSAP)
        gsap.to(cursorRing, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.15,
            ease: "power2.out"
        });
    });

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // 3. Init Canvas Animations
    if (typeof AbstractOrbitalSystem !== 'undefined') {
        new AbstractOrbitalSystem('hero-canvas');
    }
    if (typeof WaveformVisualizer !== 'undefined') {
        new WaveformVisualizer('wave-canvas');
    }

    // 4. 3D Tilt Effect on ID Card
    const idCard = document.getElementById('id-card-3d');
    if (idCard) {
        idCard.addEventListener('mousemove', (e) => {
            const rect = idCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            gsap.to(idCard.querySelector('.id-card'), {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.5,
                ease: "power2.out"
            });
        });
        
        idCard.addEventListener('mouseleave', () => {
            gsap.to(idCard.querySelector('.id-card'), {
                rotateX: 0,
                rotateY: 0,
                duration: 1,
                ease: "elastic.out(1, 0.3)"
            });
        });
    }

    // 5. Scroll Progress Bar
    const progressBar = document.getElementById('scroll-progress');
    lenis.on('scroll', (e) => {
        const scrolled = (e.scroll / e.limit) * 100;
        if(progressBar) progressBar.style.width = scrolled + '%';
    });

    // 6. GSAP Reveals
    function initGSAPReveals() {
        gsap.registerPlugin(ScrollTrigger);

        // Standard Fade Up
        const fadeUps = document.querySelectorAll('.fade-up');
        fadeUps.forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out"
            });
        });

        // Split Text Reveal (Pseudo implementation for editorial headers)
        const splitTexts = document.querySelectorAll('.split-text');
        splitTexts.forEach(el => {
            // Very basic split by words or lines could go here. 
            // For now, we simulate a premium fade-up with a slight skew.
            gsap.fromTo(el, 
                { opacity: 0, y: 40, skewY: 2 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                    },
                    opacity: 1,
                    y: 0,
                    skewY: 0,
                    duration: 1.2,
                    ease: "power4.out"
                }
            );
        });

        // Aether Lab Pinned Effect
        ScrollTrigger.create({
            trigger: ".aether-lab",
            start: "top top",
            end: "+=100%",
            pin: true,
            anticipatePin: 1
        });
    }
});
