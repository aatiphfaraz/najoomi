import Link from "next/link";
import type { Dua } from "../constants/duas";

/** Compact link to a dua page: the need it answers, in English and Hinglish. */
export default function DuaTile({ dua }: { dua: Pick<Dua, "id" | "need" | "hinglishTitle"> }) {
  return (
    <Link href={`/resources/duas/${dua.id}`} className="card card-hover group flex h-full items-center justify-between gap-3 !rounded-2xl px-4 py-3.5">
      <span className="min-w-0">
        <span className="block font-display text-[1.2rem] font-semibold leading-tight text-primary transition-colors group-hover:text-gold-deep">
          {dua.need}
        </span>
        <span className="mt-0.5 block text-[0.8rem] leading-snug text-gold-deep">{dua.hinglishTitle}</span>
      </span>
      <span aria-hidden="true" className="shrink-0 text-primary">→</span>
    </Link>
  );
}
