import type { ComponentProps } from "react";

const variants = {
  /** Hero role pills: frosted glass over the hero image; rises and brightens under the cursor. */
  role: "px-3.5 py-2 text-[13px] text-[#e8e4de] border-white/15 bg-white/6 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/12 hover:text-white",
  /** Software list. */
  tool: "px-4 py-2.5 text-[13px] font-semibold text-[#cfcac3] border-line",
};

export function Tag({ variant = "tool", className = "", ...props }: ComponentProps<"span"> & { variant?: keyof typeof variants }) {
  return <span className={`inline-block whitespace-nowrap rounded-full border ${variants[variant]} ${className}`} {...props} />;
}
