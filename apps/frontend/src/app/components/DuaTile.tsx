import Link from "next/link";
import type { Dua } from "../constants/duas";

interface DuaTileProps {
  dua: Pick<Dua, "id" | "need" | "hinglishTitle">;
  /**
   * `row`: icon beside the text (lists, sidebars, phones).
   * `stack`: the same on phones, but a taller card with the icon on top from tablet up, for wide grids.
   */
  layout?: "row" | "stack";
}

/** Link to a dua page: its icon, and the need it answers in English and Hinglish. */
export default function DuaTile({ dua, layout = "row" }: DuaTileProps) {
  const stack = layout === "stack";
  return (
    <Link
      href={`/resources/duas/${dua.id}`}
      className={`card card-hover group flex h-full items-center gap-3.5 !rounded-2xl px-3.5 py-3 ${
        stack ? "md:flex-col md:items-start md:gap-4 md:px-5 md:pb-5 md:pt-5" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`medallion h-12 w-12 !shadow-[0_0_0_3px_var(--color-paper),0_0_0_4px_var(--color-gold-light)] ${stack ? "md:h-[68px] md:w-[68px]" : ""}`}
        style={{ backgroundImage: `url(/art/duas/${dua.id}.jpg)`, backgroundSize: "128%" }}
      />
      <span className="min-w-0 flex-1">
        <span className={`block font-display text-[1.2rem] font-semibold leading-tight text-primary transition-colors group-hover:text-gold-deep ${stack ? "md:text-[1.35rem]" : ""}`}>
          {dua.need}
        </span>
        <span className="mt-0.5 block text-[0.8rem] leading-snug text-gold-deep">{dua.hinglishTitle}</span>
      </span>
      <span
        aria-hidden="true"
        className={`shrink-0 text-primary transition-transform group-hover:translate-x-0.5 ${stack ? "md:mt-auto md:self-end md:text-sm md:font-bold" : ""}`}
      >
        {stack ? (
          <>
            <span className="md:hidden">→</span>
            <span className="hidden md:inline">Read dua →</span>
          </>
        ) : (
          "→"
        )}
      </span>
    </Link>
  );
}
