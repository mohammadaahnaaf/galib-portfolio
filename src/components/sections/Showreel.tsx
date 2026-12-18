import { media } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Video } from "@/components/ui/Video";

/** The showreel, directly under the hero: an edge-to-edge, one-screen-tall background video (muted loop, no controls). */
export function Showreel() {
  return (
    <section aria-label="Showreel" className="pb-20 sm:pb-[110px]">
      <Reveal>
        <Video
          className="pointer-events-none block h-screen w-full bg-card object-cover"
          src={media.showreel}
          poster={media.showreelPoster}
          autoPlay
          muted
          loop
          playsInline
        />
      </Reveal>
    </section>
  );
}
