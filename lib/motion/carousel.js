// Circular card positions keep every study mounted while the gallery travels.
export function createCarousel({ gsap, Draggable }, viewport, onChange, reduced) {
  const cards = [...viewport.querySelectorAll('.work-card')];
  const count = cards.length;
  const state = { position: 0 };
  const proxy = document.createElement('div');
  let animation;
  let drag;
  let spacing;
  let lastSelected = -1;

  const wrap = (value) => ((value % count) + count) % count;
  function render() {
    cards.forEach((card, index) => {
      let distance = wrap(index - state.position + count / 2) - count / 2;
      gsap.set(card, {
        x: distance * spacing,
        y: Math.abs(distance) * 28,
        rotation: distance * 5,
        scale: 1 - Math.min(Math.abs(distance), 2) * 0.06,
        zIndex: count - Math.round(Math.abs(distance)),
        opacity: Math.abs(distance) > 1.7 ? 0 : 1,
        force3D: true,
      });
    });
    const selected = wrap(Math.round(state.position));
    if (selected !== lastSelected) {
      lastSelected = selected;
      cards.forEach((card, index) => card.setAttribute('aria-hidden', String(index !== selected)));
      onChange(selected);
    }
  }

  function resize() {
    spacing = cards[0].offsetWidth + Math.min(32, viewport.clientWidth * 0.025);
    render();
    gsap.set(proxy, { x: -state.position * spacing });
    drag?.update();
  }

  function go(position) {
    animation?.kill();
    drag?.tween?.kill();
    animation = gsap.to(state, {
      position, duration: reduced() ? 0 : 1, ease: 'ldxr-spatial',
      onUpdate: render,
      onComplete: () => { gsap.set(proxy, { x: -state.position * spacing }); drag?.update(); },
    });
  }

  viewport.classList.add('is-spatial');
  resize();
  drag = Draggable.create(proxy, {
    type: 'x', trigger: viewport, inertia: !reduced(), allowNativeTouchScrolling: true,
    dragResistance: 0.05, minimumMovement: 6,
    snap: (value) => Math.round(value / spacing) * spacing,
    onPressInit() { animation?.kill(); gsap.set(proxy, { x: -state.position * spacing }); },
    onDrag() { state.position = -this.x / spacing; render(); },
    onThrowUpdate() { state.position = -this.x / spacing; render(); },
    onRelease() { if (!this.isThrowing) go(Math.round(state.position)); },
  })[0];
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(viewport);

  return {
    step(delta) { go(Math.round(state.position) + delta); },
    select(index) {
      const current = Math.round(state.position);
      let delta = wrap(index - current);
      if (delta > count / 2) delta -= count;
      go(current + delta);
    },
    destroy() {
      animation?.kill(); drag.kill(); resizeObserver.disconnect();
      viewport.classList.remove('is-spatial');
      gsap.set(cards, { clearProps: 'transform,opacity,zIndex' });
    },
  };
}
