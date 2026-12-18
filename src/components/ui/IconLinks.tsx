import type { IconLink } from "@/data/types";
import { BrandIcon } from "./BrandIcon";
import { Button } from "./Button";

/** A row of round brand-icon links. */
export function IconLinks({ links, className = "" }: { links: IconLink[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {links.map((l) => (
        <Button key={l.href} href={l.href} variant="social" external={l.external} aria-label={l.label} title={l.label}>
          <BrandIcon name={l.icon} />
        </Button>
      ))}
    </div>
  );
}
