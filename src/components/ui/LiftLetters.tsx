import { Fragment } from "react";

// The hovered letter jumps and turns accent; its neighbours rise halfway.
const letter =
  "inline-block transition duration-300 ease-out-soft hover:-translate-y-[0.14em] hover:scale-110 hover:text-accent [&:hover+span]:-translate-y-[0.07em] [&:has(+span:hover)]:-translate-y-[0.07em]";

/** Text split into letters that react to the cursor. Words never break; hide it from screen readers and label the parent. */
export function LiftLetters({ text }: { text: string }) {
  return text.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {[...word].map((ch, i) => (
          <span key={i} className={letter}>
            {ch}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}
