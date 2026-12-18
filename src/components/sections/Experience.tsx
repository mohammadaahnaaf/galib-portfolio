import Image from "next/image";
import type { CSSProperties } from "react";
import { experience } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container, Section, SectionHeader } from "@/components/ui/Layout";

export function Experience() {
  return (
    <Section id="experience">
      <Container>
        <SectionHeader title="Experience" text="Brands I've worked with closely, on strategy as well as design." />
        <div className="grid gap-4">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.06}>
              <Card
                style={{ "--c": job.color } as CSSProperties}
                className="grid items-center justify-items-center gap-[30px] text-center md:grid-cols-[220px_1fr]"
              >
                <div>
                  {/* Links to the company's site when it has one; without `href` it's plain content. */}
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={job.url && `${job.company} website (opens in a new tab)`}
                    className="mx-auto mb-4 block w-fit transition duration-300 [&[href]:hover]:scale-105"
                  >
                    <Image
                      src={job.logo}
                      alt=""
                      width={128}
                      height={48}
                      unoptimized
                      className="h-12 w-32 object-contain"
                    />
                  </a>
                  <div className="text-2xl font-bold tracking-[-.5px]">{job.company}</div>
                  <div className="mt-1 text-sm text-dim">{job.meta}</div>
                </div>
                <div className="justify-self-start text-left">
                  <h4 className="mb-2 text-[17px] font-semibold">{job.role}</h4>
                  <ul className="grid gap-1.5 text-[14.5px] text-muted">
                    {job.points.map((p) => (
                      <li
                        key={p}
                        className="pl-[17px] -indent-[17px] before:mr-2.5 before:inline-block before:h-0.5 before:w-[7px] before:bg-accent before:align-middle before:content-['']"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
