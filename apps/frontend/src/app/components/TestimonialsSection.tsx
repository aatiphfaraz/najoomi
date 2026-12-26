"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import React, { useEffect, useState } from "react";
import Arch from "./ui/Arch";
import { Stars } from "./PractitionerCard";

// Reviews already published on practitioner profiles, shown word for word.
// The portraits are faceless illustrations, not pictures of the reviewers.
const testimonials = [
  {
    rating: 5,
    text: "I was lost after my divorce, but Najoomi’s Islamic counselling helped me find hope and self-worth again. The guidance was gentle, spiritual, and truly healing.",
    name: "Ayesha",
    location: "Delhi",
    portrait: "/art/reviews/ayesha.jpg",
  },
  {
    rating: 5,
    text: "Riyaz sahab ne meri family par jo bandish thi, uska hal Quranic tareeqe se nikala. Ab ghar mein barkat aur sukoon hai.",
    name: "Shabana",
    location: "Kanpur",
    portrait: "/art/reviews/shabana.jpg",
  },
  {
    rating: 5,
    text: "I came to Dr. Anees for a Ramal reading during a very confusing time. His words were not just answers, they were raah dikhane wali roshni. Today, I feel more at peace and confident in my decisions.",
    name: "Sameer",
    location: "Lucknow",
    portrait: "/art/reviews/sameer.jpg",
  },
  {
    rating: 5,
    text: "Black magic ka asar lag raha tha, lekin unki spiritual consulting ne mujhe himmat di aur cheezein behtar ho gayi.",
    name: "Khaleel",
    location: "Delhi",
    portrait: "/art/reviews/khaleel.jpg",
  },
];

/**
 * Client stories as an arcade: one arch niche per reviewer, standing on a gold line.
 * The arches are the selector; the chosen one grows and the quote beside it changes.
 */
export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 1, spacing: 24 },
    loop: true,
    slideChanged(s) {
      setCurrent(s.track.details.rel);
    },
  });

  // Gentle autoplay; stops for visitors who prefer reduced motion.
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => slider.current?.next(), 7000);
    return () => clearInterval(timer);
  }, [slider]);

  return (
    <section className="container-x" aria-label="Reviews">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-paper md:rounded-[1.75rem]">
        {/* soft warm glow behind the arcade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-70"
          style={{ background: "radial-gradient(closest-side, #f3e6c8, rgba(243,230,200,0))" }}
        />

        <div className="relative grid md:grid-cols-[350px_minmax(0,1fr)] md:items-stretch lg:grid-cols-[450px_minmax(0,1fr)]">
          {/* Arcade of reviewers */}
          <div className="relative flex min-w-0 flex-col justify-end px-5 pt-7 md:pl-9 md:pr-0 md:pt-8">
            <span aria-hidden="true" className="sparkle absolute left-5 top-5 text-sm text-gold-light md:left-8 md:top-7">✦</span>
            <span aria-hidden="true" className="sparkle absolute right-6 top-9 text-xs text-gold-light" style={{ animationDelay: "1.6s" }}>✧</span>
            <div className="flex h-[150px] items-end justify-center gap-2 sm:h-[176px] md:h-[236px] md:gap-2.5 lg:gap-3" role="tablist" aria-label="Choose a review">
              {testimonials.map((t, i) => {
                const active = current === i;
                return (
                  <button
                    key={t.name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Review from ${t.name}`}
                    onClick={() => slider.current?.moveToIdx(i)}
                    className={`shrink-0 cursor-pointer transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
                      active ? "w-[92px] opacity-100 sm:w-[108px] md:w-[118px] lg:w-[146px]" : "w-[62px] opacity-55 hover:opacity-90 sm:w-[74px] md:w-[62px] lg:w-[86px]"
                    }`}
                  >
                    <Arch src={t.portrait} alt="" width={240} height={360} shoulder={132} gap={active ? 9 : 0} stroke={active ? "#b6894a" : "transparent"} />
                  </button>
                );
              })}
            </div>
            {/* the line the arches stand on */}
            <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-gold-light to-transparent md:via-gold-light/80" />
          </div>

          {/* Quote */}
          <div className="relative min-w-0 px-6 pb-8 pt-6 sm:px-9 md:py-10 md:pl-9 md:pr-12">
            <span aria-hidden="true" className="pointer-events-none absolute right-6 top-2 select-none font-display text-[7rem] leading-none text-gold-light/25 md:right-10 md:top-4 md:text-[9rem]">
              ”
            </span>
            <div className="eyebrow">Reviews</div>
            <div ref={sliderRef} className="keen-slider mt-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="keen-slider__slide">
                  <Stars rating={t.rating} className="h-4 w-4" />
                  <blockquote className="mt-3 font-display text-[1.35rem] font-medium leading-[1.35] text-primary sm:text-[1.5rem] md:text-[1.65rem]">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    {t.name}
                    {t.location ? <span className="font-normal text-mute"> · {t.location}</span> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-5 flex gap-2" aria-hidden="true">
              {testimonials.map((t, i) => (
                <span key={t.name} className={`h-1.5 rounded-full transition-all ${current === i ? "w-7 bg-primary" : "w-1.5 bg-line-strong"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
