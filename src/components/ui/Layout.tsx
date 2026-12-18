import type { ComponentProps, ReactNode } from "react";

/** Centered content column: min(1240px, 100% - 48px). */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-[min(1240px,calc(100%-48px))] ${className}`} {...props} />;
}

/** Standard page section with the site's vertical rhythm. */
export function Section({ className = "", ...props }: ComponentProps<"section">) {
  return <section className={`py-20 sm:py-[110px] ${className}`} {...props} />;
}

/** Accent-colored word inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-accent">{children}</span>;
}

/** Centered section title and subtitle. */
export function SectionHeader({ title, text }: { title: ReactNode; text: string }) {
  return (
    <div className="mb-11 text-center">
      <h2 className="text-[clamp(34px,4.5vw,56px)] font-extrabold leading-[1.05] tracking-[-.035em]">{title}</h2>
      <p className="mx-auto mt-3 max-w-[520px] text-muted">{text}</p>
    </div>
  );
}
