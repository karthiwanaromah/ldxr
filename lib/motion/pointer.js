export function animatePointer({ gsap }, surface) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const hint = document.createElement('div');
  hint.className = 'motion-cursor-hint';
  hint.setAttribute('aria-hidden', 'true');
  const strip = document.createElement('div');
  strip.className = 'cursor-hint-strip';
  const labels = [document.createElement('span'), document.createElement('span')];
  strip.append(...labels);
  hint.append(strip);
  document.body.append(hint);
  const xTo = gsap.quickTo(hint, 'x', { duration: 0.4, ease: 'power3.out' });
  const yTo = gsap.quickTo(hint, 'y', { duration: 0.4, ease: 'power3.out' });
  const coordinateX = surface.querySelector('[data-coordinate-x]');
  const coordinateY = surface.querySelector('[data-coordinate-y]');
  let marquee;
  let active;
  let timer;

  function hide() {
    if (!active) return;
    hint.classList.remove('is-active');
    active = null;
    clearTimeout(timer);
    timer = setTimeout(() => { marquee?.kill(); }, 400);
  }

  function move(event) {
    if (window.scrollY < window.innerHeight) {
      if (coordinateX) coordinateX.textContent = String(Math.round(event.clientX)).padStart(4, '0');
      if (coordinateY) coordinateY.textContent = String(Math.round(event.clientY)).padStart(4, '0');
    }
    const target = event.target.closest('.spatial-viewport, .stack');
    if (!target || document.body.dataset.menuOpen || event.target.closest('a, button')) { if (active) hide(); return; }
    xTo(Math.min(event.clientX + 18, innerWidth - 150));
    yTo(Math.min(event.clientY + 18, innerHeight - 48));
    if (target === active) return;
    clearTimeout(timer);
    active = target;
    const text = target.matches('.stack') ? 'Move things around · ' : 'Drag to explore · ';
    labels.forEach((label) => { label.textContent = text; });
    marquee?.kill();
    gsap.set(labels, { xPercent: 0 });
    marquee = gsap.to(labels, { xPercent: -100, duration: Math.max(1.8, text.length / 5), repeat: -1, ease: 'none' });
    hint.classList.add('is-active');
  }
  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerleave', hide);
  window.addEventListener('ldxr:menu', hide);
  window.addEventListener('scroll', hide, { passive: true });
  return () => {
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerleave', hide);
    window.removeEventListener('ldxr:menu', hide);
    window.removeEventListener('scroll', hide);
    clearTimeout(timer); marquee?.kill(); gsap.killTweensOf(hint); hint.remove();
  };
}
