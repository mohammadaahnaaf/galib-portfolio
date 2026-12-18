import type { WorkSection as Section } from "@/data/types";
import { Container } from "@/components/ui/Layout";
import { WorkGroup } from "./WorkGroup";

export function WorkSection({ section }: { section: Section }) {
  return (
    <section id={section.id} className="scroll-mt-[72px] pb-[30px] pt-[70px] sm:pb-[60px] sm:pt-[100px]">
      <Container>
        <div className="mb-[46px] border-b border-line pb-7 text-center">
          <h2 className="text-[clamp(36px,5.2vw,68px)] font-extrabold leading-none tracking-[-.04em]">{section.title}</h2>
          <p className="mx-auto mt-3 max-w-[520px] text-[15.5px] text-muted">{section.intro}</p>
        </div>

        {section.groups.map((g, i) => (
          <WorkGroup key={g.id} group={g} first={i === 0} />
        ))}
      </Container>
    </section>
  );
}
