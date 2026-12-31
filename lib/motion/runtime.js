let pending;

export function motionRuntime() {
  if (!pending) {
    pending = new Promise((resolve, reject) => {
      const deadline = performance.now() + 10000;
      function check() {
        const { gsap, ScrollTrigger, SplitText, CustomEase, Draggable, InertiaPlugin, Flip, Lenis } = window;
        if (gsap && ScrollTrigger && SplitText && CustomEase && Draggable && InertiaPlugin && Flip && Lenis) {
          gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Draggable, InertiaPlugin, Flip);
          CustomEase.create("ldxr-energy", "M0,0 C0.625,0.05 0,1 1,1");
          CustomEase.create("ldxr-spatial", "0.25, 0.1, 0, 1");
          resolve({ gsap, ScrollTrigger, SplitText, Draggable, Flip, Lenis });
        } else if (performance.now() > deadline) {
          pending = null;
          reject(new Error("Motion libraries did not load; the static page remains available."));
        } else {
          requestAnimationFrame(check);
        }
      }
      check();
    });
  }
  return pending;
}

export function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
