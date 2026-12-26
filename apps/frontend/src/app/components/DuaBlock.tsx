import { Amiri } from "next/font/google";
import type { DuaText } from "../constants/duas";

// Loaded only on pages that show a dua.
const arabicFont = Amiri({ subsets: ["arabic"], weight: ["400", "700"], display: "swap" });

/** One dua: Arabic, transliteration, meaning in English and Hinglish, and its source. */
export default function DuaBlock({ dua, heading }: { dua: DuaText; heading?: string }) {
  return (
    <section className="card overflow-hidden">
      {heading && (
        <h2 className="border-b border-line px-5 py-3.5 font-display text-[1.3rem] font-semibold text-primary sm:px-7">{heading}</h2>
      )}
      <p
        lang="ar"
        dir="rtl"
        className={`${arabicFont.className} whitespace-pre-line bg-sand/50 px-5 py-7 text-center text-[1.75rem] leading-[2.1] text-night-900 sm:px-8 sm:text-[2.05rem]`}
      >
        {dua.arabic}
      </p>
      <dl className="divide-y divide-line px-5 sm:px-7">
        <div className="py-4">
          <dt className="eyebrow !text-[0.66rem] !tracking-[0.2em]">Transliteration</dt>
          <dd className="mt-1.5 text-[1.02rem] italic leading-relaxed text-ink">{dua.transliteration}</dd>
        </div>
        <div className="py-4">
          <dt className="eyebrow !text-[0.66rem] !tracking-[0.2em]">Meaning</dt>
          <dd className="mt-1.5 font-display text-[1.25rem] font-medium leading-snug text-primary">{dua.translation}</dd>
        </div>
        <div className="py-4">
          <dt className="eyebrow !text-[0.66rem] !tracking-[0.2em]">Tarjuma (Hinglish)</dt>
          <dd className="mt-1.5 text-[0.98rem] leading-relaxed text-ink">{dua.hinglish}</dd>
        </div>
        <div className="py-4">
          <dt className="eyebrow !text-[0.66rem] !tracking-[0.2em]">Source</dt>
          <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">
            <span className="font-semibold text-ink">{dua.source}</span>
            {dua.sourceNote ? <>. {dua.sourceNote}</> : null}
          </dd>
        </div>
      </dl>
    </section>
  );
}
