import type { ComponentProps } from "react";

const variants = {
  /** Frosted glass with a glowing accent ring; fills on hover (calls to action). */
  outline:
    "px-[22px] py-3 text-sm border border-accent text-accent bg-white/6 backdrop-blur-md shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] hover:bg-accent hover:text-[#0b0a10] hover:shadow-[0_0_28px_color-mix(in_srgb,var(--color-accent)_65%,transparent)]",
  /** Small chip with a border (brand rail). */
  chip: "px-2 py-1.5 text-[11px] border",
  /** Borderless tab (work sections rail). */
  tab: "px-4 py-[9px] text-[13px]",
  /** Round 56px brand-icon link (contact). */
  social: "size-14 justify-center border border-line text-fg hover:border-accent hover:text-accent",
  /** Round 48px control (lightbox close / prev / next). */
  icon: "size-12 justify-center border border-line bg-white/8 text-xl text-white hover:bg-white/18",
};

const activeStyles = {
  // Active chips and tabs only darken their text: JumpRail slides a light pill under them.
  chip: ["text-ink border-transparent", "text-muted border-line hover:text-fg hover:border-white/25"],
  tab: ["text-ink", "text-muted hover:text-fg"],
};

export type ButtonVariant = keyof typeof variants;

type Shared = { variant?: ButtonVariant; active?: boolean; className?: string };
type AsLink = Shared & ComponentProps<"a"> & { href: string; external?: boolean };
type AsButton = Shared & ComponentProps<"button"> & { href?: undefined };

function buttonClass(variant: ButtonVariant = "outline", active = false, className = "") {
  const state = variant === "chip" || variant === "tab" ? activeStyles[variant][active ? 0 : 1] : "";
  return `inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition duration-200 ${variants[variant]} ${state} ${className}`;
}

/** Renders an `<a>` when given `href`, otherwise a `<button>`. */
export function Button(props: AsLink | AsButton) {
  if (props.href !== undefined) {
    const { variant, active, className, external, ...rest } = props;
    return (
      <a
        className={buttonClass(variant, active, className)}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...rest}
      />
    );
  }
  const { variant, active, className, ...rest } = props;
  return <button type="button" className={buttonClass(variant, active, className)} {...rest} />;
}
