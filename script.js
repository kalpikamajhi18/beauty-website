document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger)
  


const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top 70%",
  }
});

// Image animation
tl.from(".hero-image img", {
  opacity: 0,
  x: -80,
  duration: 1.2,
  ease: "power3.out"
})

// Heading stagger animation
.from(".hero-content h1 span", {
  opacity: 0,
  y: 60,
  stagger: 0.15,
  duration: 1,
  ease: "power4.out"
}, "-=0.6")

// Paragraph
.from(".hero-content p", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power3.out"
}, "-=0.4")

// Button
.from(".hero-content .hero-btn", {
  opacity: 0,
  scale: 0.8,
  duration: 0.6,
  ease: "back.out(1.7)"
}, "-=0.3");






gsap.from(".about-hero", {
  opacity: 0,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".about-hero",
    start: "top 75%"
  }
});

gsap.from(".about-left h1", {
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about-hero",
    start: "top 75%"
    
  }
});

gsap.from(".desc, .btn2", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".about-hero",
    start: "top 70%"
  }
});

gsap.from(".text h3", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".text",
    start: "top 80%"
  }
});





// Left image
gsap.from(".left-image img", {
  scale: 1.1,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".experience-section",
    start: "top 75%"
  }
});

// Experience card
gsap.from(".experience-box", {
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".experience-section",
    start: "top 75%"
  }
});

// Right text + button
gsap.from(".right-content h1, .btn3", {
  y: 40,
  opacity: 0,
  duration: 0.9,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".right-content",
    start: "top 75%"
  }
});

// Gallery images
gsap.from(".thumbs img", {
  y: 30,
  opacity: 0,
  duration: 0.7,
  stagger: 0.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".thumbs",
    start: "top 80%"
  }
});





 



gsap.from(".testimonial-header .right img", {
  scale: 1.1,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".testimonial-section",
    start: "top 75%"
  }
}); 



 });