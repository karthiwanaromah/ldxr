"use client";

import ArrowIcon from "../ArrowIcon";
import { useRef } from "react";
import Artwork from "../Artwork";
import { industries } from "../../lib/industries";
import { site } from "../../lib/site";
import { motionRuntime, reducedMotion } from "../../lib/motion/runtime";

export default function Industries() {
  const rail = useRef(null);

  async function move(direction) {
    const element = rail.current;
    const card = element.firstElementChild;
    const left = Math.max(0, Math.min(element.scrollWidth - element.clientWidth, element.scrollLeft + direction * (card.offsetWidth + 15)));
    try {
      const { gsap } = await motionRuntime();
      gsap.to(element, {
        scrollLeft: left, duration: reducedMotion() ? 0 : 0.65, ease: "power2.inOut", overwrite: true,
        onStart: () => { element.style.scrollSnapType = "none"; },
        onComplete: () => { element.style.removeProperty("scroll-snap-type"); },
        onInterrupt: () => { element.style.removeProperty("scroll-snap-type"); },
      });
    } catch { element.scrollLeft = left; }
  }

  return (
    <section className="industries" id="industries" aria-labelledby="industries-title">
      <div className="gutter editorial-heading">
        <div>
          <small className="chip">Applications</small>
          <h2 id="industries-title">Different industries.<br />New ways to experience them.</h2>
        </div>
        <a className="pill" href={`mailto:${site.email}`}>Find your application <ArrowIcon /></a>
      </div>
      <div className="industry-rail" ref={rail} tabIndex={0} aria-label="Industry applications" data-lenis-prevent-horizontal>
        {industries.map((industry) => (
          <article className="industry-card" key={industry.name}>
            <div className="industry-art">
              <Artwork name={industry.image} alt="" sizes="(max-width: 700px) 80vw, 30vw" />
              <span className="industry-caption">LDXR / {industry.name}</span>
            </div>
            <small>{industry.name}</small>
            <h3>{industry.title}</h3>
            <p>{industry.description}</p>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(industry.name + " XR enquiry")}`} aria-label={`Discuss an XR project for ${industry.name}`}>
              Explore possibilities <ArrowIcon />
            </a>
          </article>
        ))}
      </div>
      <div className="gutter industry-controls">
        <span>Built around your world.</span>
        <div>
          <button className="pill" onClick={() => move(-1)} aria-label="Previous industries"><ArrowIcon direction="left" /></button>
          <button className="pill" onClick={() => move(1)} aria-label="Next industries"><ArrowIcon direction="right" /></button>
        </div>
      </div>
    </section>
  );
}
