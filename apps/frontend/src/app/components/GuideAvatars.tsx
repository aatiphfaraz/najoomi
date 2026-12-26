"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Practitioner } from "../constants/practitioners";

const byFeaturedThenRating = (a: Practitioner, b: Practitioner) => {
  const star = (b.starPractitioner ? 1 : 0) - (a.starPractitioner ? 1 : 0);
  return star !== 0 ? star : (b.rating || 0) - (a.rating || 0);
};

/** "Dr Anees Ahmad" -> "Anees"; "Maliha Naaz" -> "Maliha". */
const shortName = (name: string) => name.replace(/^(dr\.?|mufti|haji|hafiz|maulana|qari)\s+/i, "").trim().split(/\s+/)[0];

/**
 * Pill showing the top three practitioners of one type: overlapping photos, their first names and how many more there are.
 * The same idea as the "Verified guides" pill in the home page hero, with live data.
 */
export default function GuideAvatars({ type, noun }: { type: "najoomi" | "therapist"; noun: string }) {
  const [list, setList] = useState<Practitioner[] | null>(null);

  useEffect(() => {
    fetch(`/api/practitioners?type=${type}`)
      .then((res) => res.json())
      .then((data) => setList(((data.practitioners as Practitioner[]) || []).filter((p) => p.type === type).sort(byFeaturedThenRating)))
      .catch(() => setList([]));
  }, [type]);

  if (list && list.length === 0) return null;
  const top = (list || []).slice(0, 3);
  const extra = list ? list.length - top.length : 0;

  return (
    <span className="mt-4 inline-flex w-max max-w-full items-center gap-2 rounded-full border border-line bg-cream py-1.5 pl-1.5 pr-3 sm:gap-3 sm:pr-4">
      <span className="flex shrink-0">
        {list
          ? top.map((p, i) => (
              <Image
                key={p._id}
                src={p.image || "/najoomi-logo.png"}
                alt=""
                width={72}
                height={72}
                className={`h-8 w-8 shrink-0 rounded-full border-2 border-gold-light object-cover sm:h-9 sm:w-9 ${i > 0 ? "-ml-2.5" : ""}`}
              />
            ))
          : [0, 1, 2].map((i) => (
              <span key={i} className={`h-8 w-8 shrink-0 animate-pulse rounded-full border-2 border-gold-light bg-sand sm:h-9 sm:w-9 ${i > 0 ? "-ml-2.5" : ""}`} />
            ))}
      </span>
      {/* Phones: just the count. Larger screens: first names and the count. */}
      {list && extra > 0 && <span className="text-[12.5px] font-semibold text-primary sm:hidden">+{extra}</span>}
      {list && (
        <span className="hidden min-w-0 text-[12.5px] leading-tight text-mute sm:block">
          <b className="block truncate text-[13.5px] font-semibold text-ink">{top.map((p) => shortName(p.name)).join(", ")}</b>
          {extra > 0 ? `+${extra} more ${noun}` : noun}
        </span>
      )}
    </span>
  );
}
