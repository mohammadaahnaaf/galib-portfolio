import type { ComponentProps } from "react";

/**
 * A 1px ring in `--c` (the accent red unless the element sets its own), glowing 2px wide on hover.
 * Also used on the About portrait.
 */
export const ring =
  "[--c:var(--color-accent)] border border-(--c) transition duration-300 hover:ring-2 hover:ring-(--c)/40 hover:shadow-[0_0_28px_color-mix(in_srgb,var(--c)_55%,transparent)]";

const variants = {
  /** Padded black panel (experience). */
  surface: "rounded-[18px] bg-black p-[30px]",
  /** Padded black panel (services). */
  service: "rounded-[18px] bg-black p-7",
  /** Edge-to-edge media tile (gallery); fills with `--c` and switches text to `--on-c` on hover. */
  media: "[--on-c:#000] overflow-hidden rounded-2xl bg-card hover:bg-(--c) hover:text-(--on-c)",
};

export type CardVariant = keyof typeof variants;

/** Media card children that set their own text color need `group-hover:text-(--on-c)`. */
export function Card({
  variant = "surface",
  className = "",
  ...props
}: ComponentProps<"div"> & { variant?: CardVariant }) {
  return <div className={`group ${ring} ${variants[variant]} ${className}`} {...props} />;
}
