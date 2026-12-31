"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, site } from "../lib/site";
import ArrowIcon from "./ArrowIcon";
import { motionRuntime, reducedMotion } from "../lib/motion/runtime";

export default function Menu() {
  const dialog = useRef(null);
  const drawer = useRef(null);
  const opener = useRef(null);
  const animation = useRef(null);
  const closing = useRef(false);
  const previousOverflow = useRef("");
  const [opened, setOpened] = useState(false);
  const [current, setCurrent] = useState("top");

  useEffect(() => {
    return () => {
      animation.current?.kill();
      if (dialog.current?.open) {
        document.documentElement.style.overflow = previousOverflow.current;
        delete document.body.dataset.menuOpen;
        window.dispatchEvent(new CustomEvent("ldxr:menu", { detail: { open: false } }));
      }
    };
  }, []);

  async function open() {
    if (dialog.current.open) return;
    closing.current = false;
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.dataset.menuOpen = "true";
    window.dispatchEvent(new CustomEvent("ldxr:menu", { detail: { open: true } }));
    setCurrent(location.hash.slice(1) || "top");
    setOpened(true);
    dialog.current.showModal();

    try {
      const { gsap } = await motionRuntime();
      if (!dialog.current.open || closing.current) return;
      const surface = document.getElementById("site-surface");
      const shade = dialog.current.querySelector(".menu-shade");
      animation.current?.kill();
      if (reducedMotion()) {
        gsap.set(surface, { x: -drawer.current.offsetWidth });
        gsap.set(drawer.current, { xPercent: 0 });
        gsap.set(shade, { opacity: 1 });
        gsap.set(dialog.current.querySelectorAll('.drawer-primary a, .drawer-bottom > div'), { opacity: 1, xPercent: 0, yPercent: 0 });
        return;
      }
      const timeline = gsap.timeline({ defaults: { ease: "ldxr-energy" } });
      animation.current = timeline;
      timeline.fromTo(drawer.current, { xPercent: 100 }, { xPercent: 0, duration: 0.8 }, 0)
        .to(surface, { x: -drawer.current.offsetWidth, duration: 0.8 }, 0)
        .fromTo(shade, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
        .fromTo(".menu-frame", { borderRadius: 0 }, { borderRadius: 24, duration: 0.5 }, 0)
        .fromTo(dialog.current.querySelectorAll(".drawer-primary a"), { opacity: 0, xPercent: 12 }, { opacity: 1, xPercent: 0, duration: 0.85, stagger: 0.045 }, 0)
        .fromTo(dialog.current.querySelectorAll(".drawer-bottom > div"), { opacity: 0, yPercent: 30 }, { opacity: 1, yPercent: 0, duration: 0.62, stagger: 0.035 }, 0.18)
        .fromTo(dialog.current.querySelector(".drawer-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.18);
      timeline.fromTo(dialog.current.querySelector('.menu-close path:first-child'), { rotation: 0, y: 0 }, { rotation: 45, y: 4, transformOrigin: '50% 50%', duration: 0.35 }, 0.05)
        .fromTo(dialog.current.querySelector('.menu-close path:last-child'), { rotation: 0, y: 0 }, { rotation: -45, y: -4, transformOrigin: '50% 50%', duration: 0.35 }, 0.05);
    } catch {
      // Native modal navigation remains usable when motion is unavailable.
    }
  }

  async function close(destination) {
    if (!dialog.current.open || closing.current) return;
    closing.current = true;
    const finish = () => {
      const surface = document.getElementById("site-surface");
      surface.style.removeProperty("transform");
      document.documentElement.style.overflow = previousOverflow.current;
      delete document.body.dataset.menuOpen;
      window.dispatchEvent(new CustomEvent("ldxr:menu", { detail: { open: false } }));
      dialog.current.close();
      setOpened(false);
      closing.current = false;
      opener.current?.focus({ preventScroll: true });
      if (destination) {
        const target = document.getElementById(destination);
        if (target) {
          history.pushState(null, "", `#${destination}`);
          if (window.ldxrLenis) window.ldxrLenis.scrollTo(target, { offset: -96, immediate: reducedMotion() });
          else target.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" });
        }
      }
    };
    try {
      const { gsap } = await motionRuntime();
      animation.current?.kill();
      if (reducedMotion()) { finish(); return; }
      const timeline = gsap.timeline({ defaults: { ease: "ldxr-energy" }, onComplete: finish });
      animation.current = timeline;
      timeline.to(dialog.current.querySelectorAll(".drawer-primary a, .drawer-bottom > div"), { opacity: 0, duration: 0.3 }, 0)
        .to(document.getElementById("site-surface"), { x: 0, duration: 0.6 }, 0)
        .to(drawer.current, { xPercent: 100, duration: 0.6 }, 0)
        .to(dialog.current.querySelector(".menu-shade"), { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 0);
    } catch { finish(); }
  }

  return (
    <>
      <button ref={opener} className="menu-toggle" onClick={open} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={opened} aria-controls="site-menu">
        <span className="menu-label-mask"><span>Menu</span><span>Close</span></span>
        <svg className="menu-bars" width="28" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M1 8h26" /><path d="M1 16h26" /></svg>
      </button>
      <dialog className="site-menu" id="site-menu" ref={dialog} onCancel={(event) => { event.preventDefault(); close(); }} aria-label="Site navigation">
        <button className="menu-shade" onClick={() => close()} aria-label="Close menu backdrop"><span className="menu-frame" /></button>
        <div className="site-drawer" ref={drawer} data-lenis-prevent>
          <button className="menu-toggle menu-close" onClick={() => close()} aria-label="Close menu">
            <span>Close</span>
            <svg className="menu-bars" width="28" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M1 8h26" /><path d="M1 16h26" /></svg>
          </button>
          <nav className="drawer-primary" aria-label="Main menu">
            {navigation.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={(event) => { event.preventDefault(); close(id); }}><span>{label}</span><ArrowIcon /></a>
            ))}
          </nav>
          <div className="drawer-rule" />
          <div className="drawer-bottom">
            <div><small>Start a conversation</small><a href={`mailto:${site.email}`}>{site.email}<ArrowIcon /></a></div>
            <div><small>Our focus</small><span>XR, AI & digital experiences</span><span>From concept to launch</span></div>
          </div>
        </div>
      </dialog>
    </>
  );
}
