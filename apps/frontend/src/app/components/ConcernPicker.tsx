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
    <div className="rounded-[1.75rem] bg-white p-6 sm:p-8 md:p-10 shadow-[0_40px_80px_-30px_rgba(7,40,58,0.55)]">
      <div className="grid gap-5 lg:grid-cols-[330px_1fr] lg:gap-12 lg:items-center">
        <div>
          <h2 className="font-display text-[1.65rem] leading-tight font-semibold text-primary md:text-3xl">
            Aap kis baare mein baat karna chahte hain?
          </h2>
          <p className="mt-2 text-sm text-mute">Ek chuniye, hum sahi guide tak le chalenge.</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-2.5" role="radiogroup" aria-label="Choose a concern">
          {CONCERNS.map((c, i) => (
            <button
              key={c.service}
              type="button"
              role="radio"
              aria-checked={selected === i}
              onClick={() => setSelected(i)}
              className={`rounded-full border px-4 py-2.5 text-[0.92rem] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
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
      <div className="mt-6 flex flex-col gap-5 border-t border-[#ece6d8] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-mute">
          {["Private 1:1 sessions", "15 min se shuru", "Quran & Sunnah based"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-gold">✦</span>
              {t}
            </li>
          ))}
        </ul>
        <Link href={`/services/${target.service}`} className="btn btn-blue w-full sm:w-auto">
          Sahi guide dikhaiye <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
