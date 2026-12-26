import React from "react";
import Link from "next/link";
import GuideAvatars from "../components/GuideAvatars";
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
    type: "therapist" as const,
    noun: "therapists",
    // Condensed from `text` for narrow phone cards. Both `short` lines are kept at exactly ten words so the cards match.
    short: "Safe, private, faith-aligned counseling for emotional, mental and relational well-being",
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
    type: "najoomi" as const,
    noun: "Najumis",
    short: "Authentic dream interpretation, ruqyah and istikhara from Quran and Sunnah",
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
      <section className="container-x py-8 md:py-12">
        {/* Side by side on every screen. On phones each card shows its icon, name, a label, a short description, its top people and a link. */}
        <div className="grid auto-rows-fr grid-cols-2 gap-3 md:gap-4">
          {GROUPS.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="card card-hover group flex h-full flex-col p-4 sm:p-7 lg:p-9"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-light text-gold sm:h-14 sm:w-14 [&_svg]:h-6 [&_svg]:w-6 sm:[&_svg]:h-[30px] sm:[&_svg]:w-[30px]">
                {g.icon}
              </span>
              <span className="eyebrow mt-6 hidden sm:block">{g.eyebrow}</span>
              <h2 className="mt-3.5 text-[1.6rem] font-medium leading-none text-primary sm:mt-2.5 sm:text-[2.1rem] md:text-[2.5rem]">{g.title}</h2>
              <span className="mt-1.5 block min-h-[2.2em] text-[0.8rem] font-semibold leading-snug text-gold-deep sm:hidden">{g.eyebrow}</span>
              <p className="mt-2 text-[0.84rem] leading-[1.45] text-mute sm:hidden">{g.short}</p>
              <p className="lead mt-3 hidden max-w-[460px] sm:block">{g.text}</p>
              {/* Pinned to the bottom so the photo pills and links line up across both cards. */}
              <span className="mt-auto block">
                <GuideAvatars type={g.type} noun={g.noun} />
              </span>
              <span className="block pt-4 sm:pt-5">
                <span className="link-underline text-sm group-hover:text-gold-deep sm:text-base">
                  <span className="sm:hidden">Explore →</span>
                  <span className="hidden sm:inline">{g.cta}</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
