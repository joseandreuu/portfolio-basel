document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Clean Preloader
    const preloader = document.getElementById('preloader');
    const loadProg = document.getElementById('load-prog');
    
    if (preloader && loadProg) {
        let prog = 0;
        const int = setInterval(() => {
            prog += Math.random() * 20;
            if (prog > 100) prog = 100;
            loadProg.style.width = prog + '%';
            
            if (prog === 100) {
                clearInterval(int);
                setTimeout(() => {
                    preloader.style.transform = 'translateY(-100%)';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        initGSAP();
                    }, 800);
                }, 500);
            }
        }, 100);
    } else {
        initGSAP();
    }

    // 2. Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 3. GSAP Minimal Fades
    function initGSAP() {
        gsap.registerPlugin(ScrollTrigger);

        const fadeUps = document.querySelectorAll('.fade-up');
        fadeUps.forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power2.out"
            });
        });
    }
});
