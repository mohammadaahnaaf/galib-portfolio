"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createSilk } from "./silk";

export function SilkBackground({ src }: { src: string }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const hero = canvas?.parentElement;
    if (!canvas || !image || !hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let silk: ReturnType<typeof createSilk>;
    let visible = false;
    let frame = 0;
    let last = 0;

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      if (now - last < 1000 / 60 - 1) return;
      silk?.draw(Math.min((now - last) / 1000, 0.05));
      last = now;
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!visible || document.hidden || reduced.matches || !image.complete || !image.naturalWidth) return;

      silk ??= createSilk(canvas, image);
      if (!silk) return;
      silk.resize();
      silk.draw(0);
      canvas.style.opacity = "1";
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const reset = (event: Event) => {
      canvas.style.opacity = "";
      silk?.dispose();
      silk = undefined;
      // Allow the browser to restore lost GPU resources. Keep the image visible meanwhile.
      if (event.type === "webglcontextlost") {
        event.preventDefault();
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      sync();
    };
    const onPointer = (event: PointerEvent) => {
      if (!frame || !silk) return;
      const { left, top, width, height } = canvas.getBoundingClientRect();
      silk.ripple((event.clientX - left) / width, (event.clientY - top) / height, event.type === "pointerdown");
    };

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(sync);
    view.observe(hero);
    resize.observe(hero);
    image.addEventListener("load", reset);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", reset);
    canvas.addEventListener("webglcontextrestored", sync);
    hero.addEventListener("pointermove", onPointer, { passive: true });
    hero.addEventListener("pointerdown", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      image.removeEventListener("load", reset);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", reset);
      canvas.removeEventListener("webglcontextrestored", sync);
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerdown", onPointer);
      canvas.style.opacity = "";
      silk?.dispose();
    };
  }, [src]);

  return (
    <>
      {/* Keep the same cover crop as the animated mesh, including on tall screens. */}
      <Image
        ref={imageRef}
        src={src}
        alt=""
        fill
        sizes="max(100vw, 249vh)"
        quality={90}
        loading="eager"
        className="pointer-events-none -z-10 object-cover"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-700 motion-reduce:hidden"
      />
    </>
  );
}
