"use client";
import React, { useEffect, useState } from "react";
import PractitionerCard from "./PractitionerCard";
import PractitionerCardMini from "./PractitionerCardMini";
import SectionHeading from "./ui/SectionHeading";
import { Practitioner } from "../constants/practitioners";

interface GuidesSectionProps {
  type: "najoomi" | "therapist";
  eyebrow: string;
  title: string;
  lead: string;
  viewAll: { href: string; label: string };
  /** `paper` puts the section on a lighter band so adjacent groups read as separate. */
  tone?: "cream" | "paper";
  limit?: number;
}

const byFeaturedThenRating = (a: Practitioner, b: Practitioner) => {
  const star = (b.starPractitioner ? 1 : 0) - (a.starPractitioner ? 1 : 0);
  return star !== 0 ? star : (b.rating || 0) - (a.rating || 0);
};

/** A row of practitioners of one type, loaded from the practitioners API. */
export default function GuidesSection({ type, eyebrow, title, lead, viewAll, tone = "cream", limit = 4 }: GuidesSectionProps) {
  const [practitioners, setPractitioners] = useState<Practitioner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/practitioners?type=${type}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.practitioners) setPractitioners(data.practitioners);
        else setError("No practitioners found.");
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load practitioners.");
        setLoading(false);
      });
  }, [type]);

  const list = practitioners
    .filter((p) => p.type === type)
    .sort(byFeaturedThenRating)
    .slice(0, limit);

  return (
    <section className={tone === "paper" ? "border-y border-line bg-paper" : ""}>
      <div className="container-x section-y">
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} action={viewAll} />
        {error ? (
          <p className="text-mute">{error}</p>
        ) : loading ? (
          <div className="grid gap-4 md:grid-cols-2 md:gap-[22px] xl:grid-cols-4">
            {Array.from({ length: limit }).map((_, i) => (
              <div
                key={i}
                className={`card h-[104px] animate-pulse md:h-[400px] ${tone === "paper" ? "!bg-cream" : ""} ${i > 2 ? "hidden md:block" : ""}`}
              />
            ))}
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 md:hidden">
              {list.slice(0, 3).map((p) => (
                <PractitionerCardMini key={p._id} {...p} />
              ))}
            </div>
            <div className={`hidden gap-[22px] md:grid md:grid-cols-2 xl:grid-cols-4 ${tone === "paper" ? "[&_.card]:bg-cream" : ""}`}>
              {list.map((p) => (
                <PractitionerCard key={p._id} {...p} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
