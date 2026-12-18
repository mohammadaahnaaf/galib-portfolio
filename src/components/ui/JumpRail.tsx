"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { easeSoft } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

/**
 * Jump links turned 90°, in a pill fixed to the middle of the left or right screen edge. It slides in from that edge
 * while one of the linked sections covers the top of the screen (just under the nav), and a sliding pill marks that
 * section, or with `hover` the one under the pointer.
 */
export function JumpRail({
  side,
  label,
  links,
  variant,
  hover = false,
}: {
  side: "left" | "right";
  label: string;
  links: { id: string; title: string }[];
  variant: "tab" | "chip";
  hover?: boolean;
}) {
  const [inView, setInView] = useState("");
  const [hovered, setHovered] = useState("");
  const pill = useId();
  const ids = links.map((l) => l.id).join(" ");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const id = e.target.id;
          setInView((v) => (e.isIntersecting ? id : v === id ? "" : v));
        }),
      { rootMargin: "-100px 0px -75% 0px" },
    );
    const unbind: (() => void)[] = [];
    for (const id of ids.split(" ")) {
      const el = document.getElementById(id);
      if (!el) continue;
      io.observe(el);
      if (hover) {
        const enter = () => setHovered(id);
        const leave = () => setHovered("");
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
        unbind.push(() => (el.removeEventListener("mouseenter", enter), el.removeEventListener("mouseleave", leave)));
      }
    }
    return () => {
      io.disconnect();
      unbind.forEach((off) => off());
    };
  }, [ids, hover]);

  const active = hovered || inView;
  const away = side === "left" ? "-150%" : "150%";

  return (
    <AnimatePresence>
      {inView && (
        <motion.nav
          aria-label={label}
          initial={{ x: away, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: away, opacity: 0 }}
          transition={{ duration: 0.4, ease: easeSoft }}
          className={`fixed inset-y-0 z-40 my-auto h-fit max-sm:hidden ${side === "left" ? "left-5" : "right-5"}`}
        >
          {/* Only this inner strip is vertical: a fixed box with vertical writing-mode doesn't size to its content. */}
          <div className="flex max-h-[calc(100dvh-160px)] gap-1 overflow-y-auto rounded-full border border-line bg-ink/85 p-1.5 backdrop-blur-[14px] [writing-mode:vertical-rl]">
            {links.map((l) => {
              const on = active === l.id;
              return (
                <Button
                  key={l.id}
                  href={`#${l.id}`}
                  variant={variant}
                  active={on}
                  aria-current={on ? "location" : undefined}
                  className="relative shrink-0"
                >
                  {on && (
                    <motion.span layoutId={pill} className="absolute inset-0 rounded-full bg-fg" transition={{ duration: 0.3 }} />
                  )}
                  <span className="relative">{l.title}</span>
                </Button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
