import { cacheLife } from "next/cache";
import { contactLinks, site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { IconLinks } from "@/components/ui/IconLinks";
import { Accent, Container } from "@/components/ui/Layout";

export function Contact() {
  return (
    <section id="contact" className="pb-[120px] pt-[130px] text-center">
      <Container>
        <Reveal>
          <h2 className="mb-[34px] text-[clamp(44px,8vw,110px)] font-extrabold leading-[.95] tracking-[-.05em]">
            Got a project?
            <br />
            <Accent>Let&apos;s talk.</Accent>
          </h2>
          <IconLinks links={contactLinks} className="justify-center" />
        </Reveal>
      </Container>
    </section>
  );
}

async function currentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  return (
    <footer className="border-t border-line py-7 text-[13px] text-dim">
      <Container className="flex flex-wrap justify-between gap-5">
        <span>
          © {await currentYear()} {site.name}
        </span>
        <span>Motion · Graphic · Creative Direction</span>
      </Container>
    </footer>
  );
}
