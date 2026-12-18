"use client";

import { useState, type CSSProperties } from "react";
import type { WorkGroup as Group, WorkItem, WorkLayout } from "@/data/types";
import { thumbs } from "@/data/thumbs";
import { brickColumns, brickRows } from "@/lib/brick";
import { Reveal } from "@/components/motion/Reveal";
import { JumpRail } from "@/components/ui/JumpRail";
import { Lightbox } from "./Lightbox";
import { WorkCard } from "./WorkCard";

// Brick grids: cards per row at phone / tablet / desktop. The grid has twice that many columns (see lib/brick).
const bricks: Record<Exclude<WorkLayout, "post">, { grid: string; perRow: [number, number, number]; place: typeof brickRows }> = {
  wide: { grid: "grid-cols-1 gap-[18px] sm:grid-cols-4 md:grid-cols-6", perRow: [1, 2, 3], place: brickRows },
  // Reels: vertical brick, every other column dropped half a card.
  tall: { grid: "grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-[18px] md:grid-cols-10", perRow: [2, 3, 5], place: brickColumns },
};

const company = (w: WorkItem) => w.label.split(" · ")[0];
const slug = (s: string) => s.toLowerCase().replace(/\W+/g, "-");

function Cards({ items, layout, onOpen }: { items: WorkItem[]; layout: WorkLayout; onOpen: (i: number) => void }) {
  if (layout === "post") {
    // Justified rows: each card keeps its image's ratio (--r), and growing in proportion to it gives every card in a
    // row the same height. The max-width stops a short last row growing past 1.35x the row height, so it centers.
    return (
      <div className="flex flex-wrap justify-center gap-3 [--h:160px] sm:gap-[18px] sm:[--h:220px] md:[--h:300px]">
        {items.map((item, i) => {
          const t = thumbs[item.thumb];
          return (
            <div
              key={item.thumb}
              className="min-w-0 max-w-[calc(var(--r)*var(--h)*1.35)] grow-(--r) basis-[calc(var(--r)*var(--h))]"
              style={{ "--r": t ? t.w / t.h : 16 / 9 } as CSSProperties}
            >
              <Reveal delay={(i % 4) * 0.06}>
                <WorkCard item={item} layout={layout} onOpen={() => onOpen(i)} />
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }

  const { grid, perRow, place } = bricks[layout];
  const [phone, tablet, desktop] = perRow.map((n) => place(items.length, n));
  return (
    <div className={`grid ${grid}`}>
      {items.map((item, i) => (
        <div
          key={item.thumb}
          className="[grid-area:var(--b)] sm:[grid-area:var(--b-sm)] md:[grid-area:var(--b-md)]"
          style={{ "--b": phone[i], "--b-sm": tablet[i], "--b-md": desktop[i] } as CSSProperties}
        >
          <Reveal delay={(i % 4) * 0.06}>
            <WorkCard item={item} layout={layout} onOpen={() => onOpen(i)} />
          </Reveal>
        </div>
      ))}
    </div>
  );
}

export function WorkGroup({ group, first }: { group: Group; first: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  const brands = group.byBrand ? [...new Set(group.items.map(company))] : [];
  const sets = group.byBrand ? brands.map((b) => group.items.filter((w) => company(w) === b)) : [group.items];
  const links = brands.map((b) => ({ id: `${group.id}-${slug(b)}`, title: b }));
  const items = sets.flat(); // display order, for the lightbox

  return (
    <>
      {group.heading && (
        <h3
          className={`mb-[26px] text-center text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-.02em] ${
            first ? "" : "mt-[70px] border-t border-line pt-[30px]"
          }`}
        >
          {group.heading}
        </h3>
      )}

      <div className="mb-[54px]">
        {group.label && <h4 className="mb-[18px] text-center text-lg font-semibold text-[#d9d5cf]">{group.label}</h4>}

        {sets.map((set, k) => {
          const start = sets.slice(0, k).flat().length;
          return (
            <div key={k} id={links[k]?.id} className={`scroll-mt-[88px] ${k ? "mt-12" : ""}`}>
              {links[k] && <h4 className="mb-[18px] text-center text-lg font-semibold text-[#d9d5cf]">{links[k].title}</h4>}
              <Cards items={set} layout={group.layout} onOpen={(i) => setOpen(start + i)} />
            </div>
          );
        })}
      </div>

      {links.length > 0 && <JumpRail side="right" label="Brands" links={links} variant="chip" hover />}

      <Lightbox
        items={items}
        index={open}
        tall={group.layout === "tall"}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
