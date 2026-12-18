import type { BrandIconName } from "@/components/ui/BrandIcon";

export type WorkItem = {
  title: string;
  /** "Company · Kind". The company part groups `byBrand` groups. */
  label: string;
  /** Card thumbnail. For image pieces it is also the full-size image. */
  thumb: string;
  /** YouTube video id. */
  youtube?: string;
  /** Self-hosted MP4. */
  video?: string;
  duration?: string;
  /** A 9:16 video placed in a wide group. */
  tall?: boolean;
};

export type WorkLayout = "wide" | "tall" | "post";

export type WorkGroup = {
  id: string;
  heading?: string;
  label?: string;
  layout: WorkLayout;
  /** List the pieces brand by brand, with a rail to jump between brands. */
  byBrand?: boolean;
  items: WorkItem[];
};

export type WorkSection = {
  id: string;
  title: string;
  intro: string;
  groups: WorkGroup[];
};

export type LinkItem = { label: string; href: string; external?: boolean };

/** Icon-only link; `label` is its accessible name and hover tooltip. */
export type IconLink = LinkItem & { icon: BrandIconName };
