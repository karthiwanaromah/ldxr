export function animateExpertise({ gsap, Flip, ScrollTrigger }, section) {
  if (!section) return () => {};
  const panels = [...section.querySelectorAll(".expertise-panel")];
  const control = section.querySelector(".expertise-autoplay-control");
  const paused = new Set(["outside"]);
  const progress = { value: 0 };
  let selected = 0;
  let clock;
  let transition;
  let manuallyPaused = false;
  let refreshTimer;
  let hoverTimer;
  let lastHeight = section.offsetHeight;
  const mobile = matchMedia('(max-width: 767px)');

  function syncPause() {
    if (paused.size || manuallyPaused || document.hidden || mobile.matches) clock?.pause();
    else clock?.resume();
    control.textContent = manuallyPaused ? "Play automatic panels" : "Pause automatic panels";
    control.setAttribute("aria-pressed", String(manuallyPaused));
    control.hidden = mobile.matches;
  }

  function startClock() {
    clock?.kill();
    progress.value = 0;
    section.querySelectorAll(".panel-progress").forEach((bar) => gsap.set(bar, { scaleX: 0 }));
    section.querySelectorAll(".panel-percent").forEach((label) => { label.textContent = "0%"; });
    const panel = panels[selected];
    const bar = panel.querySelector(".panel-progress");
    const label = panel.querySelector(".panel-percent");
    let lastPercent = -1;
    clock = gsap.to(progress, {
      value: 1, duration: 4.5, delay: 0.85, ease: "none", paused: true,
      onUpdate() {
        gsap.set(bar, { scaleX: progress.value });
        const pct = Math.round(progress.value * 100);
        if (pct !== lastPercent) {
          lastPercent = pct;
          label.textContent = `${pct}%`;
        }
      },
      onComplete: () => activate((selected + 1) % panels.length),
    });
    syncPause();
  }

  function activate(index) {
    transition?.kill();
    const state = Flip.getState(panels);
    panels.forEach((panel, i) => { panel.open = i === index; });
    selected = index;
    transition = Flip.from(state, {
      duration: 0.85,
      ease: "ldxr-energy",
      scale: true,
      onComplete: () => {
        const nextHeight = section.offsetHeight;
        if (nextHeight !== lastHeight) {
          lastHeight = nextHeight;
          ScrollTrigger.refresh();
        }
      },
    });
    gsap.fromTo(panels[index].querySelector(".expertise-body"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.12, ease: "power3.out", overwrite: true });
    startClock();
  }

  const click = (event) => {
    const summary = event.target.closest("summary");
    const panel = summary?.parentElement;
    if (!panel?.matches(".expertise-panel")) return;
    event.preventDefault();
    if (panels.indexOf(panel) !== selected) activate(panels.indexOf(panel));
  };
  const enter = () => { paused.add("hover"); syncPause(); };
  const leave = () => { clearTimeout(hoverTimer); hoverTimer = null; paused.delete("hover"); syncPause(); };
  const hover = (event) => {
    if (mobile.matches || event.pointerType === 'touch' || event.buttons) return;
    const panel = event.target.closest('.expertise-panel');
    const index = panels.indexOf(panel);
    if (index < 0 || index === selected || hoverTimer) return;
    hoverTimer = setTimeout(() => {
      hoverTimer = null;
      if (panel.matches(':hover')) activate(index);
    }, 60);
  };
  const focus = () => { paused.add("focus"); syncPause(); };
  const blur = (event) => { if (!section.contains(event.relatedTarget)) { paused.delete("focus"); syncPause(); } };
  const togglePause = () => { manuallyPaused = !manuallyPaused; syncPause(); };
  const visibility = () => syncPause();
  const menu = (event) => { if (event.detail.open) paused.add("menu"); else paused.delete("menu"); syncPause(); };
  const details = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120); };
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) paused.delete("outside"); else paused.add("outside");
    syncPause();
  }, { threshold: 0.2 });

  control.hidden = false;
  section.addEventListener("click", click);
  section.addEventListener("pointerenter", enter);
  section.addEventListener("pointerleave", leave);
  section.addEventListener("pointermove", hover, { passive: true });
  section.addEventListener("focusin", focus);
  section.addEventListener("focusout", blur);
  section.addEventListener("toggle", details, true);
  control.addEventListener("click", togglePause);
  document.addEventListener("visibilitychange", visibility);
  mobile.addEventListener('change', syncPause);
  window.addEventListener("ldxr:menu", menu);
  observer.observe(section);
  startClock();

  return () => {
    clock?.kill(); transition?.kill(); clearTimeout(refreshTimer); clearTimeout(hoverTimer); observer.disconnect();
    control.hidden = true;
    section.removeEventListener("click", click);
    section.removeEventListener("pointerenter", enter);
    section.removeEventListener("pointerleave", leave);
    section.removeEventListener("pointermove", hover);
    section.removeEventListener("focusin", focus);
    section.removeEventListener("focusout", blur);
    section.removeEventListener("toggle", details, true);
    control.removeEventListener("click", togglePause);
    document.removeEventListener("visibilitychange", visibility);
    mobile.removeEventListener('change', syncPause);
    window.removeEventListener("ldxr:menu", menu);
    panels.forEach((panel, i) => { panel.open = i === 0; });
    gsap.set(panels, { clearProps: "transform,transformOrigin,width,height" });
  };
}
