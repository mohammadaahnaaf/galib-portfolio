import Image from "next/image";
import { about, media, profileLinks, site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { IconLinks } from "@/components/ui/IconLinks";
import { ring } from "@/components/ui/Card";
import { Accent, Container, Section } from "@/components/ui/Layout";

export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid items-center gap-[60px] md:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <Image
              src={media.portrait}
              alt={site.name}
              width={640}
              height={800}
              sizes="(max-width: 980px) 360px, 480px"
              className={`aspect-[4/5] w-full rounded-[22px] object-cover saturate-[.95] max-md:mx-auto max-md:max-w-[360px] ${ring}`}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mb-12  text-start text-[clamp(32px,4vw,50px)] font-extrabold leading-[1.08] tracking-[-.03em]">
              Hi, I&apos;m Galib. <br />I make brands <Accent>move</Accent>.
            </h2>
            {about.map((p) => (
              <p key={p} className="mb-4 text-[16.5px] text-muted">
                {p}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#contact" variant="outline">
                Hire me
              </Button>
              <IconLinks links={profileLinks} />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
