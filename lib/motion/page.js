import { animateExpertise } from "./expertise";
import { animatePointer } from "./pointer";

// Reference measurements and source locations are recorded in MOTION.md.
export function animatePage(runtime, surface) {
  const { gsap, ScrollTrigger, SplitText, Draggable, Lenis } = runtime;
  const disposers = [];
  const media = gsap.matchMedia();
  const themeTriggers = [];

  function syncHeader() {
    document.body.dataset.navTheme = themeTriggers.some((trigger) => trigger.isActive) ? "dark" : "light";
  }

  // Header colours follow the surface underneath, rather than a permanent bar.
  surface.querySelectorAll(".reel, .work, footer").forEach((section) => {
    themeTriggers.push(ScrollTrigger.create({
      trigger: section,
      start: "top top+=38",
      end: "bottom top+=38",
      onToggle: syncHeader,
      onRefresh: syncHeader,
    }));
  });
  syncHeader();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const useLenis = matchMedia("(hover: hover) and (pointer: fine)").matches;
    disposers.push(animateExpertise(runtime, surface.querySelector("#services")));
    disposers.push(animatePointer(runtime, surface));
    const context = gsap.context(() => {
      const headings = surface.querySelectorAll(".intro h1, .work-intro h2, .culture h2, .editorial-heading h2, .approach h2, .footer-intro h2");
      headings.forEach((heading) => {
        const base = getComputedStyle(heading).color;
        const muted = base.replace("rgb(", "rgba(").replace(")", ", 0.2)");
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
        const load = heading.matches("h1");
        const split = SplitText.create(heading, {
          type: "words,chars",
          autoSplit: true,
          wordsClass: "motion-word",
          charsClass: "motion-character",
          onSplit(self) {
            const duration = Math.min(1.04, Math.max(0.56, self.chars.length * 0.016));
            const stagger = duration / Math.max(self.chars.length, 1);
            const timeline = gsap.timeline(load ? { delay: 0.2 } : {
              scrollTrigger: { trigger: heading, start: "top 95%", end: "center 60%", scrub: useLenis ? true : 0.1 },
            });
            timeline.fromTo(self.chars, { color: muted }, { color: accent, duration: 0.12, stagger, ease: "power2.out" })
              .to(self.chars, { color: base, duration: 0.28, stagger, ease: "power2.in" }, 0.12);
            return timeline;
          },
        });
        disposers.push(() => split.revert());
      });

      // Media moves inside its mask, with the reference's 4% / 3% overscan.
      const amount = matchMedia("(max-width: 767px)").matches ? 3 : 4;
      const scrub = useLenis ? true : 0.25;
      surface.querySelectorAll(".reel, .process-art:not(.sketch)").forEach((mask) => {
        const image = mask.querySelector("img");
        if (!image) return;
        gsap.fromTo(image, { yPercent: -amount, scale: 1 + amount * 0.02, force3D: true }, {
          yPercent: amount, ease: "none", force3D: true,
          scrollTrigger: { trigger: mask, start: "top bottom", end: "bottom top", scrub },
        });
      });

      // Animate the industry rail images from one shared ScrollTrigger instead of ten per-frame triggers.
      const industryRail = surface.querySelector(".industry-rail");
      const industryImages = industryRail ? industryRail.querySelectorAll(".industry-art img") : [];
      if (industryRail && industryImages.length) {
        gsap.fromTo(industryImages, { yPercent: -amount, scale: 1 + amount * 0.02, force3D: true }, {
          yPercent: amount, ease: "none", force3D: true,
          scrollTrigger: { trigger: industryRail, start: "top bottom", end: "bottom top", scrub },
        });
      }

      surface.querySelectorAll(".work-copy, .expertise-heading, .expertise-panels, .culture-copy, .editorial-heading, .process-grid, .note-banner, .studio-belief, .studio-signature, .footer-wordmark").forEach((element) => {
        gsap.from(element, {
          y: 30, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
        });
      });

      const footer = surface.querySelector("footer");
      const footerInner = footer?.firstElementChild;
      if (footerInner && matchMedia("(min-width: 768px) and (min-height: 541px)").matches) {
        gsap.from(footerInner, {
          yPercent: -15, ease: "none",
          scrollTrigger: { trigger: footer, start: "clamp(top bottom)", end: "clamp(top top)", scrub: true },
        });
      }

      const cards = [...surface.querySelectorAll(".stack img")];
      const returns = new Map();
      cards.forEach((card) => {
        const drag = Draggable.create(card, {
          type: "x,y", edgeResistance: 0.8, inertia: true, bounds: ".culture",
          onPress() { clearTimeout(returns.get(card)); gsap.killTweensOf(card); gsap.set(card, { zIndex: 4 }); },
          onRelease() {
            returns.set(card, setTimeout(() => gsap.to(card, { x: 0, y: 0, duration: 1, ease: "power2.inOut", onComplete: () => gsap.set(card, { clearProps: "zIndex" }) }), 3000));
          },
        })[0];
        disposers.push(() => { clearTimeout(returns.get(card)); drag.kill(); });
      });

      // The reference footer letters respond independently to the pointer.
      const wordmark = surface.querySelector(".footer-wordmark");
      if (wordmark && matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const letters = [...wordmark.querySelectorAll(".wordmark-letter")];
        let boxes = [];
        const enter = () => { boxes = letters.map((letter) => letter.getBoundingClientRect()); };
        const move = (event) => letters.forEach((letter, index) => {
          const box = boxes[index];
          if (!box) return;
          const dx = event.clientX - box.left - box.width / 2;
          const dy = event.clientY - box.top - box.height / 2;
          const force = Math.max(0, 1 - Math.hypot(dx, dy) / 160);
          gsap.to(letter, { x: -dx * force * 0.12, y: -dy * force * 0.12, rotation: dx / 160 * force * 14, scale: 1 + force * 0.15, duration: 0.6, ease: "power3.out", overwrite: true });
        });
        const leave = () => gsap.to(letters, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.8, ease: "power3.out", overwrite: true });
        wordmark.addEventListener("pointerenter", enter);
        wordmark.addEventListener("pointermove", move);
        wordmark.addEventListener("pointerleave", leave);
        disposers.push(() => { wordmark.removeEventListener("pointerenter", enter); wordmark.removeEventListener("pointermove", move); wordmark.removeEventListener("pointerleave", leave); });
      }
    }, surface);

    let lenis;
    if (useLenis) {
      lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
        anchors: { offset: -96 },
      });
      window.ldxrLenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const menu = (event) => event.detail.open ? lenis.stop() : lenis.start();
      window.addEventListener("ldxr:menu", menu);
      disposers.push(() => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        window.removeEventListener("ldxr:menu", menu);
        lenis.destroy();
        window.ldxrLenis = null;
      });
    }
    return () => {
      context.revert();
      disposers.splice(0).reverse().forEach((dispose) => dispose());
    };
  });

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", refresh, { once: true });
  ScrollTrigger.refresh();

  return () => {
    media.revert();
    themeTriggers.forEach((trigger) => trigger.kill());
    window.removeEventListener("load", refresh);
    delete document.body.dataset.navTheme;
  };
}
