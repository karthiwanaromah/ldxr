"use client";

import { useEffect, useRef } from "react";
import { motionRuntime } from "../lib/motion/runtime";
import { animatePage } from "../lib/motion/page";

export default function MotionRoot({ children }) {
  const surface = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup;
    motionRuntime().then((runtime) => {
      if (!cancelled) cleanup = animatePage(runtime, surface.current);
    }).catch(() => {}); // The static page remains readable if scripts are unavailable.
    return () => { cancelled = true; cleanup?.(); };
  }, []);

  return <div className="site-surface" id="site-surface" ref={surface}>{children}</div>;
}
