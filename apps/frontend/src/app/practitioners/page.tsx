import React from "react";
import Link from "next/link";
import PageHero from "../components/ui/PageHero";

const iconProps = {
  width: 30,
  height: 30,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const GROUPS = [
  {
    href: "/practitioners/therapists",
    eyebrow: "Faith-based counselling",
    title: "Therapists",
    text: "Our licensed therapists offer confidential, faith-aligned counseling for emotional, mental, and relational well-being, blending expertise with compassion",
    cta: "Explore Therapists →",
    icon: (
      <svg {...iconProps}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    href: "/practitioners/najoomis",
    eyebrow: "Spiritual guides",
    title: "Najumis",
    text: "Our expert Najumis specialize in spiritual guidance, dream interpretation, ruqyah, istikhara, and holistic Islamic support rooted in Quran and Sunnah",
    cta: "Explore Najumis →",
    // Eight-point star, the same motif as the site's star lattice.
    icon: (
      <svg {...iconProps}>
        <rect x="4.75" y="4.75" width="14.5" height="14.5" />
        <rect x="4.75" y="4.75" width="14.5" height="14.5" transform="rotate(45 12 12)" />
      </svg>
    ),
  },
];

export default function PractitionersPage() {
  return (
    <>
      <PageHero title="Meet Our Practitioners" />
      <section className="container-x py-12 md:py-20">
        <div className="grid gap-4 md:grid-cols-2 md:gap-[22px]">
          {GROUPS.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="card card-hover group flex h-full flex-col p-7 sm:p-10 lg:p-14"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-light text-gold">
                {g.icon}
              </span>
              <span className="eyebrow mt-8">{g.eyebrow}</span>
              <h2 className="mt-3 text-[2.4rem] font-medium leading-none text-primary md:text-[3rem]">{g.title}</h2>
              <p className="lead mt-4 max-w-[460px]">{g.text}</p>
              <span className="mt-auto block pt-9">
                <span className="link-underline group-hover:text-gold-deep">{g.cta}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
