"use client";
import Link from "next/link";
import { useState } from "react";

/** Everyday concerns mapped to the service page that answers them. */
const CONCERNS = [
  { label: "Nikah & rishte", service: "marriage-and-relationship-guidance" },
  { label: "Nazar / bandish", service: "ruqyah-and-spiritual-cleansing" },
  { label: "Khwab ka matlab", service: "islamic-dream-interpretation" },
  { label: "Karobar & rizq", service: "ilm-e-ramal" },
  { label: "Dil ki bechaini", service: "islamic-counseling" },
  { label: "Bada faisla", service: "istikhara-guidance" },
  { label: "Sehat", service: "tibb-e-nabwi" },
  { label: "Bachche ka naam", service: "baby-naming" },
];

export default function ConcernPicker() {
  const [selected, setSelected] = useState(0);
  const target = CONCERNS[selected];

  return (
    <div className="rounded-[1.5rem] bg-white p-5 sm:p-6 md:px-8 md:py-7 shadow-[0_30px_60px_-30px_rgba(7,40,58,0.55)]">
      <div className="grid gap-4 lg:grid-cols-[300px_1fr] lg:gap-10 lg:items-center">
        <div>
          <h2 className="font-display text-[1.5rem] leading-tight font-semibold text-primary md:text-[1.7rem]">
            Aap kis baare mein baat karna chahte hain?
          </h2>
          <p className="mt-1.5 text-sm text-mute">Choose one and we&apos;ll take you to the right service.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Choose a concern">
          {CONCERNS.map((c, i) => (
            <button
              key={c.service}
              type="button"
              role="radio"
              aria-checked={selected === i}
              onClick={() => setSelected(i)}
              className={`rounded-full border px-3.5 py-2 text-[0.88rem] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
                selected === i
                  ? "border-primary bg-primary text-white"
                  : "border-[#d9dfe2] bg-white text-ink hover:border-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-4 border-t border-[#ece6d8] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <ul className="hidden flex-wrap gap-x-6 gap-y-1.5 text-sm text-mute sm:flex">
          {["Private 1:1 sessions", "Sessions from 15 minutes", "Quran & Sunnah based"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-gold">✦</span>
              {t}
            </li>
          ))}
        </ul>
        <Link href={`/services/${target.service}`} className="btn btn-blue w-full sm:w-auto">
          Find the right guide <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
