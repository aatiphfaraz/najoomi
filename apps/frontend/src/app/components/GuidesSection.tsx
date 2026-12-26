"use client";
import React, { useEffect, useState } from "react";
import PractitionerCard from "./PractitionerCard";
import SectionHeading from "./ui/SectionHeading";
import { Practitioner } from "../constants/practitioners";

interface GuidesSectionProps {
  type: "najoomi" | "therapist";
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

/** A row of practitioners of one type, loaded from the practitioners API. A swipe row on phones, a grid from tablet up. */
export default function GuidesSection({ type, title, lead, viewAll, tone = "cream", limit = 4 }: GuidesSectionProps) {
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

  const rowClass = `hscroll [--hscroll-w:68%] md:grid md:auto-rows-fr md:grid-cols-2 md:gap-4 lg:grid-cols-4 ${tone === "paper" ? "[&_.card]:bg-cream" : ""}`;

  return (
    <section className={tone === "paper" ? "border-y border-line bg-paper" : ""}>
      <div className="container-x section-y">
        <SectionHeading title={title} lead={lead} action={viewAll} />
        {error ? (
          <p className="text-mute">{error}</p>
        ) : loading ? (
          <div className={rowClass}>
            {Array.from({ length: limit }).map((_, i) => (
              <div key={i} className="card h-[330px] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className={rowClass}>
            {list.map((p) => (
              <PractitionerCard key={p._id} {...p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
