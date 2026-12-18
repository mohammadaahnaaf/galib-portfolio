"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

const spring = { stiffness: 120, damping: 18, mass: 0.6 };

/** Tilts and shifts its content gently towards the mouse while it moves over the parent element (the hero). */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Pointer position across the parent, -0.5 to 0.5 on each axis.
  const px = useSpring(0, spring);
  const py = useSpring(0, spring);
  const rotateX = useTransform(py, (v) => v * -8);
  const rotateY = useTransform(px, (v) => v * 10);
  const x = useTransform(px, (v) => v * 16);
  const y = useTransform(py, (v) => v * 10);

  useEffect(() => {
    const area = ref.current?.parentElement;
    if (!area) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const r = area.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    };
    const leave = () => (px.set(0), py.set(0));
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [px, py]);

  return (
    <motion.div ref={ref} style={{ rotateX, rotateY, x, y, transformPerspective: 1000 }} className={className}>
      {children}
    </motion.div>
  );
}
