
/* REGISTER GSAP PLUGIN */

gsap.registerPlugin(ScrollTrigger);

console.log("GAMEHUB loaded!");
console.log("GSAP version:", gsap.version);


/* HERO ANIMATION */

const tl = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

tl.from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1
});

tl.from(".eyebrow", {
    y: 30,
    opacity: 0,
    duration: 0.7
}, "-=0.4");

tl.from("h1", {
    y: 80,
    opacity: 0,
    duration: 1
}, "-=0.3");

tl.from(".description", {
    y: 30,
    opacity: 0,
    duration: 0.8
}, "-=0.5");

tl.from(".hero-buttons button", {
    y: 25,
    opacity: 0,
    stagger: 0.2,
    duration: 0.6
}, "-=0.4");

tl.from(".glow-orb", {
    scale: 0,
    opacity: 0,
    duration: 1.3,
    ease: "back.out(1.7)"
}, "-=1");

tl.from(".orb-ring", {
    scale: 0.5,
    opacity: 0,
    duration: 1
}, "-=0.8");

tl.from(".visual-text", {
    opacity: 0,
    scale: 0.7,
    duration: 0.8
}, "-=0.6");


/* CONTINUOUS ORB MOVEMENT */

gsap.to(".glow-orb", {
    y: -18,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


/* FEATURED SECTION ANIMATIONS */

gsap.from(".section-label", {
    scrollTrigger: {
        trigger: ".featured-section",
        start: "top 80%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8
});

gsap.from(".featured-title", {
    scrollTrigger: {
        trigger: ".featured-title",
        start: "top 85%"
    },
    y: 60,
    opacity: 0,
    duration: 1
});


/* GAME CARD ANIMATIONS */

gsap.from(".game-card", {
    scrollTrigger: {
        trigger: ".game-grid",
        start: "top 85%",
        toggleActions: "play none none none"
    },
    y: 80,
    opacity: 0,
    scale: 0.95,
    duration: 0.9,
    stagger: 0.2,
    ease: "power3.out"
});
