"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ROOT_MEANINGS,
  calculateAbjad,
  calculateBirthNumber,
  describePairing,
  type AbjadResult,
} from "../../lib/abjad";

type Mode = "single" | "marriage";

/** Caption above a result figure. */
const resultLabel = "text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold-deep";
/** The figure itself: large serif numerals. */
const resultFigure = "font-display font-semibold leading-none text-primary";
const resultPanel = "rounded-2xl border border-line bg-cream p-5 sm:p-6";
const notePanel = "rounded-2xl border border-line p-5 sm:p-6";

function Breakdown({ label, result }: { label: string; result: AbjadResult }) {
  if (result.letters.length === 0) return null;
  return (
    <div className={resultPanel}>
      <p className={resultLabel}>{label}</p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className={`${resultFigure} text-[3.25rem] sm:text-6xl`}>{result.total}</span>
        <span className="text-sm font-semibold text-gold-deep">
          root number <span className="font-display text-2xl leading-none">{result.root}</span>
        </span>
      </p>
      <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4" aria-label="Value of each letter">
        {result.letters.map((item, index) => (
          <li key={`${item.letter}-${index}`} className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink">
            <bdi className="font-semibold text-primary">{item.letter}</bdi> = {item.value}
          </li>
        ))}
      </ul>
      {result.approximate && (
        <p className="mt-4 text-xs leading-relaxed text-mute">
          Typed in English letters, so this is an approximation. For the exact value, type the name in Arabic or Urdu script.
        </p>
      )}
    </div>
  );
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("single");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [partnerName, setPartnerName] = useState("");

  const nameResult = useMemo(() => calculateAbjad(name), [name]);
  const partnerResult = useMemo(() => calculateAbjad(partnerName), [partnerName]);
  const birth = useMemo(() => calculateBirthNumber(dob), [dob]);

  const hasName = nameResult.letters.length > 0;
  const hasPartner = partnerResult.letters.length > 0;

  return (
    <div className="card p-5 sm:p-8 md:p-10">
      <div
        role="tablist"
        aria-label="Calculator type"
        className="mb-7 grid grid-cols-2 gap-1 rounded-2xl border border-line bg-sand p-1 sm:inline-grid sm:rounded-full"
      >
        {([
          ["single", "Name & date of birth"],
          ["marriage", "Marriage compatibility"],
        ] as [Mode, string][]).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={mode === value}
            onClick={() => setMode(value)}
            className={`cursor-pointer rounded-xl px-2 py-2.5 text-[0.8rem] font-semibold leading-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:rounded-full sm:px-5 sm:text-sm ${mode === value ? "bg-primary text-white" : "text-primary hover:bg-paper"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="adad-name" className="field-label">
            {mode === "marriage" ? "First person's name" : "Your name"}
          </label>
          <input
            id="adad-name"
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. محمد or Muhammad"
            autoComplete="off"
            dir="auto"
          />
        </div>
        {mode === "single" ? (
          <div>
            <label htmlFor="adad-dob" className="field-label">Date of birth (optional)</label>
            <input id="adad-dob" type="date" className="field min-h-[3.05rem]" value={dob} onChange={(e) => setDob(e.target.value)} />
          </div>
        ) : (
          <div>
            <label htmlFor="adad-partner" className="field-label">Second person&apos;s name</label>
            <input
              id="adad-partner"
              className="field"
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              placeholder="e.g. فاطمة or Fatima"
              autoComplete="off"
              dir="auto"
            />
          </div>
        )}
      </div>

      <div className="mt-7 space-y-4" aria-live="polite">
        {!hasName && (
          <p className="rounded-2xl border border-dashed border-line-strong px-5 py-6 text-center text-sm text-mute">
            Type a name to see its Abjad value. Nothing you enter is stored or sent anywhere.
          </p>
        )}

        {hasName && <Breakdown label={mode === "marriage" ? "First name (Adad)" : "Name number (Adad)"} result={nameResult} />}

        {mode === "single" && hasName && (
          <div className={notePanel}>
            <p className="font-display text-[1.35rem] font-semibold leading-snug text-primary">Root number {nameResult.root}: {ROOT_MEANINGS[nameResult.root]?.title}</p>
            <p className="mt-2 text-[0.94rem] leading-relaxed text-mute">{ROOT_MEANINGS[nameResult.root]?.text}</p>
          </div>
        )}

        {mode === "single" && birth && (
          <div className={resultPanel}>
            <p className={resultLabel}>Birth number</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className={`${resultFigure} text-[3.25rem] sm:text-6xl`}>{birth.root}</span>
              <span className="text-sm font-semibold text-gold-deep">digits add up to {birth.total}</span>
            </p>
            <p className="mt-4 border-t border-line pt-4 text-[0.94rem] leading-relaxed text-mute">
              <span className="font-semibold text-ink">{ROOT_MEANINGS[birth.root]?.title}.</span> {ROOT_MEANINGS[birth.root]?.text}
            </p>
          </div>
        )}

        {mode === "marriage" && hasPartner && <Breakdown label="Second name (Adad)" result={partnerResult} />}

        {mode === "marriage" && hasName && hasPartner && (() => {
          const pairing = describePairing(nameResult.root, partnerResult.root);
          const combined = nameResult.total + partnerResult.total;
          return (
            <div className={notePanel}>
              <p className={resultLabel}>Combined Adad</p>
              <p className={`${resultFigure} mt-3 text-[2.75rem] sm:text-5xl`}>{combined}</p>
              <p className="mt-5 border-t border-line pt-4 font-display text-[1.35rem] font-semibold leading-snug text-primary">
                {nameResult.root} and {partnerResult.root}: {pairing.title}
              </p>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-mute">{pairing.text}</p>
              <p className="mt-4 text-xs leading-relaxed text-mute">
                A full compatibility reading traditionally also uses the mothers&apos; names and is done by a practitioner. Numbers never replace Istikhara, sincere dua and the advice of family and people of knowledge.
              </p>
            </div>
          );
        })()}
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row">
        <Link href="/services/ilm-e-adad" className="btn btn-blue text-center">
          Get a personal Ilm-e-Adad reading
        </Link>
        <Link href="/services/istikhara-guidance" className="btn btn-outline text-center">
          Seek Istikhara guidance
        </Link>
      </div>
    </div>
  );
}
