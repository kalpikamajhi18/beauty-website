document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger);

  // --- SECTION 1: HERO ---
  // Hero Background Parallax Animation
  gsap.to(".hero-content", {
    backgroundPosition: "50% 100%",
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  const tlHero = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero",
      start: "top 80%",
    }
  });

  tlHero.from(".logoimg", {
    opacity: 0,
    y: -30,
    duration: 1,
    ease: "power3.out"
  })
    .from(".hero-image img", {
      opacity: 0,
      x: -100,
      rotation: -5,
      duration: 1.5,
      ease: "power3.out"
    }, "-=0.8")
    .from(".sec1navcenter", {
      opacity: 0,
      x: 50,
      duration: 1,
      ease: "power3.out"
    }, "-=1.2")
    .from(".hero-content h1 span", {
      opacity: 0,
      y: 80,
      stagger: 0.15,
      duration: 1.2,
      ease: "power4.out"
    }, "-=1")
    .from(".hero-content p", {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power3.out"
    }, "-=0.6")
    .from(".hero-btn", {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: "back.out(1.5)"
    }, "-=0.5");

  // --- SECTION 2: ABOUT US ---
  gsap.from(".bg-text", {
    scrollTrigger: {
      trigger: ".about-hero",
      start: "top 80%",
      scrub: 1
    },
    xPercent: 20,
    opacity: 0,
    duration: 2
  });

  const tlAbout = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-hero",
      start: "top 70%"
    }
  });

  tlAbout.from(".about-left .small-title", {
    opacity: 0, x: -30, duration: 0.8, ease: "power2.out"
  })
    .from(".about-left h1", {
      opacity: 0, y: 40, duration: 1, ease: "power3.out"
    }, "-=0.5")
    .from(".about-left .desc", {
      opacity: 0, y: 30, duration: 0.8, ease: "power2.out"
    }, "-=0.5")
    .from(".about-left .btn2", {
      opacity: 0, scale: 0.9, duration: 0.6, ease: "back.out(1.5)"
    }, "-=0.4")
    .from(".info-box", {
      opacity: 0, x: 50, stagger: 0.3, duration: 1, ease: "power3.out"
    }, "-=1");

  // --- SECTION 3: EXPERIENCE ---
  const tlExp = gsap.timeline({
    scrollTrigger: {
      trigger: ".experience-section",
      start: "top 70%"
    }
  });

  tlExp.from(".left-image img", {
    scale: 1.2, opacity: 0, duration: 1.5, ease: "power3.out"
  })
    .from(".experience-box", {
      opacity: 0, y: 50, duration: 1, ease: "power2.out"
    }, "-=1")
    .from(".right-content h1", {
      opacity: 0, y: 40, duration: 1, ease: "power3.out"
    }, "-=1")
    .from(".btn3", {
      opacity: 0, x: -30, duration: 0.8, ease: "power2.out"
    }, "-=0.6")
    .from(".thumbs img", {
      opacity: 0, y: 40, stagger: 0.2, duration: 0.8, ease: "power2.out"
    }, "-=0.5");

  // --- SECTION 4: SERVICES ---
  const tlServices = gsap.timeline({
    scrollTrigger: {
      trigger: ".services",
      start: "top 75%"
    }
  });

  tlServices.from(".services-header .small-title", {
    opacity: 0, y: -20, duration: 0.6
  })
    .from(".services-header h1", {
      opacity: 0, y: 30, duration: 0.8
    }, "-=0.4")
    .from(".services-header hr", {
      scaleX: 0, transformOrigin: "left center", duration: 0.8
    }, "-=0.4")
    .from(".service-card", {
      opacity: 0, y: 50, stagger: 0.2, duration: 1, ease: "power3.out"
    }, "-=0.2");

  // --- SECTION 5: FEATURES (WHY CHOOSE US) ---
  const tlFeaturesTop = gsap.timeline({
    scrollTrigger: {
      trigger: ".section5",
      start: "top 75%"
    }
  });

  tlFeaturesTop.from(".top-row .left-text", {
    opacity: 0, x: -50, duration: 1
  })
    .from(".top-row .right-text", {
      opacity: 0, x: 50, duration: 1
    }, "-=0.8");

  // Setup initial states for Pinning
  const features = gsap.utils.toArray('.feature');
  const sec5Images = gsap.utils.toArray('.sec5-img');

  if (features.length > 0 && sec5Images.length > 0) {
    gsap.set(features.slice(1), { opacity: 0.3, x: -20 });
    gsap.set(features[0], { opacity: 1, x: 0 });
    gsap.set(sec5Images.slice(1), { opacity: 0 });
    gsap.set(sec5Images[0], { opacity: 1 });

    const tlFeaturesPin = gsap.timeline({
      scrollTrigger: {
        trigger: ".bottom-row",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
      }
    });

    // Transition 1 to 2
    tlFeaturesPin.to(features[0], { opacity: 0.3, x: -20, duration: 1 }, "step1")
      .to(sec5Images[0], { opacity: 0, duration: 1 }, "step1")
      .to(features[1], { opacity: 1, x: 0, duration: 1 }, "step1")
      .to(sec5Images[1], { opacity: 1, duration: 1 }, "step1")
      .to({}, { duration: 0.5 }) // slight pause
      // Transition 2 to 3
      .to(features[1], { opacity: 0.3, x: -20, duration: 1 }, "step2")
      .to(sec5Images[1], { opacity: 0, duration: 1 }, "step2")
      .to(features[2], { opacity: 1, x: 0, duration: 1 }, "step2")
      .to(sec5Images[2], { opacity: 1, duration: 1 }, "step2")
      .to({}, { duration: 0.5 }); // hold final image before unpinning
  }

  // --- SECTION 6: PRICING ---
  // Floating Products Parallax
  gsap.to(".product-1", {
    y: 200,
    rotation: 25,
    ease: "none",
    scrollTrigger: {
      trigger: ".pricing-section",
      start: "top bottom",
      scrub: 1.5
    }
  });

  gsap.to(".product-2", {
    y: 150,
    rotation: -20,
    ease: "none",
    scrollTrigger: {
      trigger: ".pricing-section",
      start: "top bottom",
      scrub: 2
    }
  });

  gsap.to(".product-3", {
    y: 250,
    rotation: -10,
    ease: "none",
    scrollTrigger: {
      trigger: ".pricing-section",
      start: "top bottom",
      scrub: 1
    }
  });

  const tlPricing = gsap.timeline({
    scrollTrigger: {
      trigger: ".pricing-section",
      start: "top 75%"
    }
  });

  tlPricing.from(".floating-product", {
    opacity: 0, scale: 0.5, stagger: 0.2, duration: 1, ease: "back.out(1.5)"
  })
    .from(".pricing-header div", {
      opacity: 0, x: -40, duration: 0.8
    })
    .from(".top-btn", {
      opacity: 0, x: 40, duration: 0.8
    }, "-=0.6")
    .from(".price-card", {
      opacity: 0, y: 60, stagger: 0.2, duration: 1, ease: "power3.out"
    }, "-=0.4");

  // --- SECTION 7: TESTIMONIALS ---
  const tlTestimonials = gsap.timeline({
    scrollTrigger: {
      trigger: ".sec7section",
      start: "top 75%"
    }
  });

  tlTestimonials.from(".sec7sectionheader .left", {
    opacity: 0, y: 30, duration: 0.8
  })
    .from(".sec7sectionheader .right", {
      opacity: 0, x: 40, duration: 0.8
    }, "-=0.6")
    .from(".sec7sectioncard", {
      opacity: 0, y: 50, stagger: 0.3, duration: 1, ease: "power3.out"
    }, "-=0.4");

  // --- SECTION 8: FAQs ---
  const tlFaq = gsap.timeline({
    scrollTrigger: {
      trigger: ".section8",
      start: "top 75%"
    }
  });

  tlFaq.from(".section8right h2, .section8right small", {
    opacity: 0, y: 30, stagger: 0.2, duration: 0.8
  })
    .from(".section8btn", {
      opacity: 0, scale: 0.8, duration: 0.6
    }, "-=0.4")
    .from(".section8images img", {
      opacity: 0, scale: 0.8, rotation: 10, stagger: 0.2, duration: 1, ease: "back.out(1.2)"
    }, "-=0.6")
    .from(".section8item", {
      opacity: 0, x: -40, stagger: 0.2, duration: 0.8
    }, "-=1");

  // Add click interaction for FAQs
  const faqItems = document.querySelectorAll('.section8item');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });

  // --- SECTION 9: ARTICLES ---
  const tlArticles = gsap.timeline({
    scrollTrigger: {
      trigger: ".section9",
      start: "top 75%"
    }
  });

  tlArticles.from(".top-content .left", {
    opacity: 0, x: -40, duration: 0.8
  })
    .from(".top-content .right", {
      opacity: 0, x: 40, duration: 0.8
    }, "-=0.6")
    .from(".card-grid .card", {
      opacity: 0, y: 60, stagger: 0.15, duration: 1, ease: "power3.out"
    }, "-=0.4");

  // --- SECTION 10: FOOTER ---
  gsap.from(".footer-l1", {
    scrollTrigger: {
      trigger: ".footer",
      start: "top 85%"
    },
    opacity: 0,
    y: 40,
    stagger: 0.2,
    duration: 1,
    ease: "power2.out"
  });

  gsap.from(".footer-bottom", {
    scrollTrigger: {
      trigger: ".footer",
      start: "bottom 95%"
    },
    opacity: 0,
    duration: 1
  });
});