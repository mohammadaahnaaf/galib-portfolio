import { roles } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
// Silk background, swapped for the page-wide smoke in page.tsx. To bring it back, uncomment these two imports and <SilkBackground> below.
// import { media } from "@/data/site";
// import { SilkBackground } from "@/components/motion/SilkBackground";
import { Tilt } from "@/components/motion/Tilt";
import { Button } from "@/components/ui/Button";
import { Accent, Container } from "@/components/ui/Layout";
import { LiftLetters } from "@/components/ui/LiftLetters";
import { Tag } from "@/components/ui/Tag";

export function Hero() {
  return (
    <header
      id="top"
      className="relative isolate flex min-h-screen items-center pb-20 pt-[120px] text-left"
    >
      {/* <SilkBackground src={media.heroBackground} /> */}
      <Tilt className="w-full">
        <Container>
          <Reveal className="max-w-[860px]">
            <h1
              aria-label="Abdullah Al Galib"
              className="text-[clamp(44px,6.2vw,84px)] font-extrabold leading-none tracking-[-.04em] md:whitespace-nowrap md:text-[clamp(44px,5.4vw,80px)]"
            >
              <span aria-hidden="true">
                <LiftLetters text="Abdullah Al" />{" "}
                <Accent>
                  <LiftLetters text="Galib" />
                </Accent>
              </span>
            </h1>
            <div className="mb-7 mt-[22px] flex flex-wrap gap-2.5">
              {roles.map((r) => (
                <Tag key={r} variant="role">
                  {r}
                </Tag>
              ))}
            </div>
            <p className="mb-[34px] max-w-[560px] text-lg text-[#d9d5cf]">
              I design motion graphics, ads, brand visuals and print that make
              products easy to understand and hard to scroll past, from the idea
              and the strategy to the final frame.
            </p>
            {/* Grid columns keep both buttons as wide as the wider one; they stack on phones. */}
            <div className="grid w-fit gap-3.5 sm:grid-cols-2">
              <Button href="#motion" className="justify-center">
                See my work
              </Button>
              <Button href="#contact" className="justify-center">
                Let&apos;s work together
              </Button>
            </div>
          </Reveal>
        </Container>
      </Tilt>
    </header>
  );
}
