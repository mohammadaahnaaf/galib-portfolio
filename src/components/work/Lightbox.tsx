"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useEffectEvent, useRef } from "react";
import type { WorkItem } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { Video } from "@/components/ui/Video";
import { easeSoft } from "@/components/motion/Reveal";

type Props = {
  items: WorkItem[];
  /** Open item, or null when closed. */
  index: number | null;
  /** Videos in this list are 9:16 unless an item says otherwise. */
  tall: boolean;
  onIndex: (i: number) => void;
  onClose: () => void;
};

export function Lightbox(props: Props) {
  return <AnimatePresence>{props.index !== null && <Dialog {...props} index={props.index} />}</AnimatePresence>;
}

function Dialog({ items, index, tall, onIndex, onClose }: Props & { index: number }) {
  const item = items[index];
  const many = items.length > 1;
  const go = (step: number) => onIndex((index + step + items.length) % items.length);
  const closeRef = useRef<HTMLButtonElement>(null);

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (many && e.key === "ArrowLeft") go(-1);
    if (many && e.key === "ArrowRight") go(1);
  });

  // Lock page scroll and move focus in while open; give focus back on close.
  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    const handler = (e: KeyboardEvent) => onKey(e);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    addEventListener("keydown", handler);
    return () => {
      removeEventListener("keydown", handler);
      document.body.style.overflow = "";
      returnTo?.focus();
    };
  }, []);

  const frame =
    item.tall || tall
      ? "aspect-[9/16] w-[min(calc(100vw-48px),calc((100vh-170px)*9/16))]"
      : "aspect-video w-[min(calc(100vw-48px),1280px,calc((100vh-170px)*16/9))]";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(5,5,9,.94)] px-6 pb-6 pt-[70px] backdrop-blur-[10px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Button ref={closeRef} variant="icon" className="fixed right-[18px] top-[18px]" aria-label="Close" onClick={onClose}>
        ✕
      </Button>
      {many && (
        <>
          <Button variant="icon" className="fixed left-[18px] top-1/2 max-sm:hidden" aria-label="Previous" onClick={() => go(-1)}>
            ‹
          </Button>
          <Button variant="icon" className="fixed right-[18px] top-1/2 max-sm:hidden" aria-label="Next" onClick={() => go(1)}>
            ›
          </Button>
        </>
      )}

      <motion.div
        key={index}
        className="flex max-h-full max-w-[min(1300px,100%)] flex-col items-center"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: easeSoft }}
      >
        <div className="flex max-h-[calc(100vh-160px)] max-w-full justify-center">
          {item.youtube ? (
            <iframe
              className={`${frame} rounded-xl border-0 bg-black`}
              src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={item.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : item.video ? (
            <Video
              className="max-h-[calc(100vh-160px)] max-w-full rounded-xl"
              src={item.video}
              poster={item.thumb}
              controls
              autoPlay
              playsInline
            />
          ) : (
            <Image
              src={item.thumb}
              alt={item.title}
              width={1600}
              height={1600}
              sizes="(max-width: 1300px) 100vw, 1300px"
              className="h-auto max-h-[calc(100vh-160px)] w-auto max-w-full rounded-xl object-contain"
            />
          )}
        </div>
        <div className="mt-4 text-center">
          <div className="text-xs text-accent">{item.label}</div>
          <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
        </div>
      </motion.div>
    </motion.div>
  );
}
