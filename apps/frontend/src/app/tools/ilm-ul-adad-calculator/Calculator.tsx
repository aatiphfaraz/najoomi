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

const inputClass =
  "w-full rounded-xl border border-[#b6894a]/40 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#fde68a]";
const labelClass = "block text-sm font-semibold text-[#15577a] mb-1";

function Breakdown({ label, result }: { label: string; result: AbjadResult }) {
  if (result.letters.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[#fde68a]/70 bg-[#fcf8ef] p-5">
      <p className="text-sm font-semibold text-gray-600">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-[#15577a]">
        {result.total}
        <span className="ml-3 text-base font-semibold text-[#b6894a]">root number {result.root}</span>
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Value of each letter">
        {result.letters.map((item, index) => (
          <li key={`${item.letter}-${index}`} className="rounded-lg bg-white border border-[#b6894a]/20 px-2 py-1 text-sm text-gray-800">
            <span className="font-semibold">{item.letter}</span> = {item.value}
          </li>
        ))}
      </ul>
      {result.approximate && (
        <p className="mt-3 text-xs text-gray-600">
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
    <div className="rounded-3xl border border-[#eab308]/30 bg-white/95 p-6 md:p-8 shadow-lg">
      <div role="tablist" aria-label="Calculator type" className="mb-6 inline-flex rounded-xl border border-[#b6894a]/30 p-1">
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
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${mode === value ? "bg-[#15577a] text-white" : "text-[#15577a] hover:bg-[#fde68a]/30"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="adad-name" className={labelClass}>
            {mode === "marriage" ? "First person's name" : "Your name"}
          </label>
          <input
            id="adad-name"
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. محمد or Muhammad"
            autoComplete="off"
            dir="auto"
          />
        </div>
        {mode === "single" ? (
          <div>
            <label htmlFor="adad-dob" className={labelClass}>Date of birth (optional)</label>
            <input id="adad-dob" type="date" className={inputClass} value={dob} onChange={(e) => setDob(e.target.value)} />
          </div>
        ) : (
          <div>
            <label htmlFor="adad-partner" className={labelClass}>Second person&apos;s name</label>
            <input
              id="adad-partner"
              className={inputClass}
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              placeholder="e.g. فاطمة or Fatima"
              autoComplete="off"
              dir="auto"
            />
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4" aria-live="polite">
        {!hasName && (
          <p className="text-sm text-gray-600">Type a name to see its Abjad value. Nothing you enter is stored or sent anywhere.</p>
        )}

        {hasName && <Breakdown label={mode === "marriage" ? "First name (Adad)" : "Name number (Adad)"} result={nameResult} />}

        {mode === "single" && hasName && (
          <div className="rounded-2xl border border-[#b6894a]/20 bg-white p-5">
            <p className="font-bold text-[#15577a]">Root number {nameResult.root}: {ROOT_MEANINGS[nameResult.root]?.title}</p>
            <p className="mt-1 text-sm text-gray-700">{ROOT_MEANINGS[nameResult.root]?.text}</p>
          </div>
        )}

        {mode === "single" && birth && (
          <div className="rounded-2xl border border-[#fde68a]/70 bg-[#fcf8ef] p-5">
            <p className="text-sm font-semibold text-gray-600">Birth number</p>
            <p className="mt-1 text-3xl font-extrabold text-[#15577a]">
              {birth.root}
              <span className="ml-3 text-base font-semibold text-[#b6894a]">digits add up to {birth.total}</span>
            </p>
            <p className="mt-2 text-sm text-gray-700">
              <span className="font-semibold">{ROOT_MEANINGS[birth.root]?.title}.</span> {ROOT_MEANINGS[birth.root]?.text}
            </p>
          </div>
        )}

        {mode === "marriage" && hasPartner && <Breakdown label="Second name (Adad)" result={partnerResult} />}

        {mode === "marriage" && hasName && hasPartner && (() => {
          const pairing = describePairing(nameResult.root, partnerResult.root);
          const combined = nameResult.total + partnerResult.total;
          return (
            <div className="rounded-2xl border border-[#b6894a]/20 bg-white p-5">
              <p className="text-sm font-semibold text-gray-600">Combined Adad</p>
              <p className="mt-1 text-2xl font-extrabold text-[#15577a]">{combined}</p>
              <p className="mt-3 font-bold text-[#15577a]">
                {nameResult.root} and {partnerResult.root}: {pairing.title}
              </p>
              <p className="mt-1 text-sm text-gray-700">{pairing.text}</p>
              <p className="mt-3 text-xs text-gray-600">
                A full compatibility reading traditionally also uses the mothers&apos; names and is done by a practitioner. Numbers never replace Istikhara, sincere dua and the advice of family and people of knowledge.
              </p>
            </div>
          );
        })()}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Link href="/services/ilm-e-adad" className="inline-flex justify-center rounded-xl bg-[#15577a] px-5 py-3 font-semibold text-white hover:bg-[#0c3750] transition">
          Get a personal Ilm-e-Adad reading
        </Link>
        <Link href="/services/istikhara-guidance" className="inline-flex justify-center rounded-xl border border-[#15577a] px-5 py-3 font-semibold text-[#15577a] hover:bg-[#15577a]/10 transition">
          Seek Istikhara guidance
        </Link>
      </div>
    </div>
  );
}
