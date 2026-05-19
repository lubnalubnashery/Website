document.addEventListener("DOMContentLoaded", (event) => {
    // Custom Cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Slight delay for the outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect for cursor
    const interactiveElements = document.querySelectorAll('a, .pill, .btn-outline, .btn-primary, .btn-secondary');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(204, 255, 0, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Hero Parallax Effect
    gsap.to(".parallax-img", {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Hero Text Animation
    gsap.from(".hero-title .line", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2
    });

    gsap.from(".hero-subtitle", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.8
    });

    // Metric Engine Counters
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        ScrollTrigger.create({
            trigger: ".metrics-section",
            start: "top 80%",
            onEnter: () => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const start = 0;
                let startTime = null;

                function animateCounter(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = Math.min((currentTime - startTime) / duration, 1);
                    // Easing function (easeOutQuart)
                    const easeProgress = 1 - Math.pow(1 - progress, 4);
                    
                    counter.innerText = Math.floor(easeProgress * target);
                    
                    if (progress < 1) {
                        requestAnimationFrame(animateCounter);
                    } else {
                        counter.innerText = target;
                    }
                }
                
                requestAnimationFrame(animateCounter);
            },
            once: true // Only animate once
        });
    });

    // Chronicles of Growth Animations
    const projects = document.querySelectorAll('.project-card');
    
    projects.forEach((project, i) => {
        gsap.from(project, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: project,
                start: "top 85%",
            }
        });
    });

    // Skills Pill Animation
    gsap.from(".pill", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: ".skills-section",
            start: "top 75%",
        }
    });

    // Badges Animation
    gsap.from(".badge-card", {
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".credentials-column",
            start: "top 75%",
        }
    });
});
