import Image from "next/image";
import type { CSSProperties } from "react";
import { thumbs } from "@/data/thumbs";
import type { WorkItem, WorkLayout } from "@/data/types";
import { Card } from "@/components/ui/Card";
import { textOn } from "@/lib/color";

const frame: Record<WorkLayout, string> = { wide: "aspect-video", tall: "aspect-[9/16]", post: "aspect-[4/5]" };

const sizes: Record<WorkLayout, string> = {
  wide: "(max-width: 720px) 100vw, 420px",
  tall: "(max-width: 720px) 50vw, 260px",
  post: "(max-width: 720px) 60vw, 480px",
};

export function WorkCard({ item, layout, onOpen }: { item: WorkItem; layout: WorkLayout; onOpen: () => void }) {
  const isVideo = Boolean(item.youtube || item.video);
  const compact = layout !== "wide";
  const thumb = thumbs[item.thumb];
  const color = thumb?.color;

  return (
    <Card variant="media" style={color ? ({ "--c": color, "--on-c": textOn(color) } as CSSProperties) : undefined}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${isVideo ? "Play" : "View"} ${item.title}`}
        className="block w-full cursor-pointer text-center"
      >
        {isVideo ? (
          <div className={`relative overflow-hidden bg-[#0b0a10] ${frame[layout]}`}>
            <Image
              src={item.thumb}
              alt=""
              fill
              sizes={sizes[layout]}
              className="object-cover transition-transform duration-300 ease-out-soft group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-[58px] place-items-center rounded-full border border-white/30 bg-ink/60 transition duration-300 group-hover:scale-110 group-hover:bg-(--c)">
                <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white transition-colors duration-300 group-hover:border-l-(--on-c)" />
              </span>
            </div>
            {item.duration && (
              <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[11px] font-semibold tabular-nums text-white">
                {item.duration}
              </span>
            )}
          </div>
        ) : (
          // Images keep their own ratio: never cropped, no bars. (No size on record: 16:9 until the image loads.)
          <div className="overflow-hidden">
            <Image
              src={item.thumb}
              alt=""
              width={thumb?.w ?? 1600}
              height={thumb?.h ?? 900}
              sizes={sizes[layout]}
              className="h-auto w-full transition-transform duration-300 ease-out-soft group-hover:scale-[1.04]"
            />
          </div>
        )}

        <div className={`px-[18px] pb-[18px] pt-4 ${compact ? "max-sm:p-3" : ""}`}>
          <div className="mb-1 text-xs text-accent transition-colors duration-300 group-hover:text-(--on-c)">{item.label}</div>
          <h3 className={`font-semibold leading-[1.35] ${compact ? "text-sm sm:text-base" : "text-base"}`}>
            {item.title}
          </h3>
        </div>
      </button>
    </Card>
  );
}
