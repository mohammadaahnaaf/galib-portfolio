"use client";

import { useEffect, useRef } from "react";
import { createSmoke } from "./smoke";

/** Faint smoke fixed behind the whole page, drifting slowly on its own; the sections scroll over it. */
export function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let smoke: ReturnType<typeof createSmoke>;
    let frame = 0;
    let last = 0;

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      if (now - last < 1000 / 60 - 1) return; // at most 60 fps on high refresh screens
      smoke?.draw(Math.min((now - last) / 1000, 0.05));
      last = now;
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (document.hidden) return;
      smoke ??= createSmoke(canvas);
      if (!smoke) return; // no WebGL 2: the plain page background shows
      smoke.resize();
      smoke.draw(0);
      canvas.style.opacity = "1";
      if (reduced.matches) return; // reduced motion: keep one still frame
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const lost = (event: Event) => {
      // Allow the browser to restore the GPU context; it is rebuilt on "webglcontextrestored".
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      smoke = undefined;
      canvas.style.opacity = "";
    };

    const resize = new ResizeObserver(sync);
    resize.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", sync);
      canvas.style.opacity = "";
      smoke?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000"
    />
  );
}
