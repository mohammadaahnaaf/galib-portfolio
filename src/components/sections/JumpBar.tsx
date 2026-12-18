import { workSections } from "@/data/work";
import { JumpRail } from "@/components/ui/JumpRail";

/** Floating index of the work sections on the left screen edge. */
export function JumpBar() {
  return (
    <JumpRail side="left" label="Work sections" variant="tab" links={workSections.map(({ id, title }) => ({ id, title }))} />
  );
}
