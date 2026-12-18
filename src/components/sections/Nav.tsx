"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

/** Floating pill header, as wide as the page container. It slides away while scrolling down and back in on the way up. */
export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setHidden(y > (scrollY.getPrevious() ?? 0) && y > 120));

  return (
    <motion.nav
      initial={false}
      animate={{ y: hidden && !open ? "-170%" : "0%" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className={`fixed inset-x-0 top-2 z-50 mx-auto w-[min(1240px,calc(100%-48px))] rounded-[36px] border border-line shadow-[0_12px_40px_rgba(0,0,0,.35)] backdrop-blur-[14px] transition-colors duration-300 ${
        open ? "bg-ink/96" : "bg-ink/82"
      }`}
    >
      <div className="flex h-[72px] items-center justify-between px-6 lg:px-10">
        <TextLink variant="logo" href="#top">
          Galib<span className="text-accent">.</span>
        </TextLink>

        <div className="hidden gap-[30px] whitespace-nowrap lg:flex">
          {navLinks.map((l) => (
            <TextLink key={l.href} href={l.href}>
              {l.label}
            </TextLink>
          ))}
        </div>

        <Button href="#contact" variant="outline" className="ml-auto !py-2 max-sm:hidden lg:ml-0">
          Hire me
        </Button>
        <button
          type="button"
          className="ml-auto cursor-pointer text-[26px] leading-none sm:ml-3.5 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l) => (
              <TextLink key={l.href} variant="menu" href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </TextLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
