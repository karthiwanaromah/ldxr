"use client";

import ArrowIcon from "../ArrowIcon";
import { useEffect, useRef, useState } from "react";
import Artwork from "../Artwork";
import { studies } from "../../lib/studies";
import { motionRuntime, reducedMotion } from "../../lib/motion/runtime";
import { createCarousel } from "../../lib/motion/carousel";

export default function Lab() {
  const [current, setCurrent] = useState(0);
  const viewport = useRef(null);
  const carousel = useRef(null);

  useEffect(() => {
    let cancelled = false;
    motionRuntime().then((runtime) => {
      if (!cancelled) carousel.current = createCarousel(runtime, viewport.current, setCurrent, reducedMotion);
    }).catch(() => {});
    return () => { cancelled = true; carousel.current?.destroy(); carousel.current = null; };
  }, []);

  function select(index) {
    if (carousel.current) carousel.current.select(index);
    else {
      setCurrent(index);
      viewport.current.children[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  function step(delta) {
    if (carousel.current) carousel.current.step(delta);
    else select((current + delta + studies.length) % studies.length);
  }

  return (
    <section id="lab" className="work">
      <div className="gutter work-intro">
        <h2>From an idea to a world you can step inside<span>.</span></h2>
        <div className="work-copy">
          <p>Virtual reality, augmented reality, mixed reality and intelligent digital tools. We bring the right technologies together to make learning, exploring and working feel more intuitive.</p>
          <a className="pill" href="#services">Explore our capabilities <ArrowIcon /></a>
        </div>
      </div>
      <div className="rail spatial-viewport" ref={viewport} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Lab studies" onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); step(event.key === "ArrowLeft" ? -1 : 1); }
      }}>
        {studies.map((item, index) => {

          return (
            <figure className="work-card" key={item.title} aria-hidden={index !== current}>
              {item.image ? (
                <Artwork name={item.image} sizes="(max-width: 700px) 76vw, 38vw" alt={item.alt} />
              ) : (
                <div className="type-study"><i>Index of forms</i><strong>Aa</strong></div>
              )}
              <figcaption><b>{item.title}</b><small>{item.category}</small></figcaption>
            </figure>
          );
        })}
      </div>
      <div className="controls flex items-center justify-center gap-4">
        <button aria-label="Previous lab study" onClick={() => step(-1)}><ArrowIcon direction="left" /></button>
        <div className="gallery-dots" aria-label="Choose a lab study">
          {studies.map((study, index) => (
            <button key={study.title} aria-label={`Show ${study.title}`} aria-pressed={current === index} onClick={() => select(index)}><span /></button>
          ))}
        </div>
        <button aria-label="Next lab study" onClick={() => step(1)}><ArrowIcon direction="right" /></button>
        <span className="sr-only" role="status" aria-atomic="true">Study {current + 1} of {studies.length}: {studies[current].title}</span>
      </div>
    </section>
  );
}
