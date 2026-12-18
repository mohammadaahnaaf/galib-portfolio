import type { ComponentProps } from "react";

const variants = {
  /** Inline desktop nav link; an accent underline sweeps in from the left on hover and out to the right after. */
  nav: "relative text-sm text-muted hover:text-fg after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 after:ease-out-soft hover:after:origin-left hover:after:scale-x-100",
  /** Full-width row in the mobile menu. */
  menu: "block border-t border-line px-6 py-4 text-sm text-muted hover:text-fg",
  /** Wordmark. */
  logo: "text-xl font-extrabold tracking-[-.5px]",
};

export function TextLink({
  variant = "nav",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return <a className={`transition-colors duration-200 ${variants[variant]} ${className}`} {...props} />;
}
