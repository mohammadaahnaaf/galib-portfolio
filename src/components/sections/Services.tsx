import Image from "next/image";
import type { ReactNode } from "react";
import { services, tools } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Accent, Container, Section, SectionHeader } from "@/components/ui/Layout";
import { Tag } from "@/components/ui/Tag";

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

// Keyed by the service titles in data/site.ts.
const icons: Record<string, ReactNode> = {
  "Motion Design": (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5v7l6-3.5-6-3.5Z" />
    </svg>
  ),
  "Video Editing": (
    <svg {...iconProps}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.1 8.1 20 20M8.1 15.9 20 4" />
    </svg>
  ),
  "Graphic & Print": (
    <svg {...iconProps}>
      <path d="m12 19 7-7 3 3-7 7-3-3Z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
      <path d="m2 2 7.6 7.6" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  "Social & Strategy": (
    <svg {...iconProps}>
      <path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z" />
      <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  ),
};

export function Services() {
  return (
    <Section id="services">
      <Container>
        <SectionHeader
          title={
            <>
              What I <Accent>do</Accent>
            </>
          }
          text="One person from strategy to the last frame, so the message and the visuals stay in step."
        />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <Card variant="service" className="h-full text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  {icons[s.title]}
                </div>
                <h4 className="mb-2.5 text-[19px] font-bold">{s.title}</h4>
                <p className="text-sm text-muted">{s.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-[34px] flex flex-wrap justify-center gap-2.5">
          {tools.map((t) => (
            <Tag key={t.name} variant="tool" className="inline-flex items-center gap-2">
              {/* The name is right beside it, so the icon is decorative. */}
              <Image src={t.icon} alt="" width={20} height={20} unoptimized className="size-5 object-contain" />
              {t.name}
            </Tag>
          ))}
        </div>
      </Container>
    </Section>
  );
}
