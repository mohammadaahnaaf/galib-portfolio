"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export const easeSoft = [0.2, 0.8, 0.2, 1] as const;

/** Respects the OS "reduce motion" setting for every animation below it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Slides up 24px and fades in the first time it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.35, ease: easeSoft, delay }}
    >
      {children}
    </motion.div>
  );
}
