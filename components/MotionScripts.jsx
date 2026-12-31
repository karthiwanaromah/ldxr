import Script from "next/script";

export default function MotionScripts() {
  return ["gsap", "ScrollTrigger", "SplitText", "CustomEase", "Draggable", "InertiaPlugin", "Flip", "lenis"].map((name) => (
    <Script key={name} src={`/vendor/${name}.min.js`} strategy="beforeInteractive" />
  ));
}
