gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1.5,
  effects: true,
});

// ANIMAÇOES HERO

gsap.from(".hero", {
  opacity: 0,
  duration: 2,
});

// ANIMAÇÕES CARDS PLANOS

gsap.from(".plans", {
  opacity: 0,
  stagger: 0.5,
  y: 40,
  scrollTrigger: {
    trigger: ".plans",
    start: "top 80%",
    end: "100% 90%",
    scrub: true,
  },
});

// ANIMAÇÕES PARCEIROS

gsap.from(".parceiros .partner-box", {
  opacity: 0,
  x: 40,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".parceiros",
    start: "20% 80%",
    end: "100% 70%",
    scrub: true,
  },
});

gsap.from(".parceiros .single-numbers", {
  opacity: 0,
  x: 40,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".numbers",
    start: "20% 80%",
    end: "100% 70%",
    scrub: true,
  },
});

// ANIMAÇÕES DEPOIMENTOS

gsap.from(".testimonial", {
  opacity: 0,
  x: 40,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "20% 80%",
    end: "100% 70%",
    scrub: true,
  },
});

// ANIMAÇÕES FOOTER

gsap.from("footer", {
  y: "-30%",
  immediateRender: false,
  scrollTrigger: {
    trigger: "footer",
    scrub: true,
    invalidateOnRefresh: true,
    end: "100% 100%",
  },
});

// LETRAS ANIMADAS

const textoSlit = document.querySelectorAll(".split");

textoSlit.forEach((element) => {
  const split = SplitText.create(element, {
    type: "lines, words, chars",
    mask: "lines",
  });

  gsap.from(split.chars, {
    y: 40,
    opacity: 0,
    duration: 0.3,
    stagger: 0.03,
    scrollTrigger: {
      trigger: element,
    },
  });
});
