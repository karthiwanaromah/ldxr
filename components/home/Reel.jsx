"use client";

import { useEffect, useState } from "react";
import Artwork from "../Artwork";

export default function Reel() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!media.matches);

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <figure className="reel" aria-label="Aperture architectural concept study">
      <Artwork
        name="aperture"
        sizes="100vw"
        loading="eager"
        alt="A vermilion sphere hangs in a monumental stone aperture overlooking a desert valley."
        fetchPriority="high"
      />
      <span className="reel-light" aria-hidden="true" style={{ animationPlayState: playing ? "running" : "paused" }} />
      <button className="pill reel-toggle" aria-label={`${playing ? "Pause" : "Play"} artwork light motion`} onClick={() => setPlaying(!playing)}>
        {playing ? "Pause" : "Play"}
      </button>
      <figcaption>
        <small>LDXR / Environment study</small>
      </figcaption>
    </figure>
  );
}
