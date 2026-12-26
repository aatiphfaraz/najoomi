"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Stars } from "./PractitionerCard";

// Reviews already published on practitioner profiles, shown word for word.
const testimonials = [
  {
    rating: 5,
    text: "I was lost after my divorce, but Najoomi’s Islamic counselling helped me find hope and self-worth again. The guidance was gentle, spiritual, and truly healing.",
    name: "Ayesha",
    location: "Delhi",
  },
  {
    rating: 5,
    text: "Riyaz sahab ne meri family par jo bandish thi, uska hal Quranic tareeqe se nikala. Ab ghar mein barkat aur sukoon hai.",
    name: "Shabana",
    location: "Kanpur",
  },
  {
    rating: 5,
    text: "I came to Dr. Anees for a Ramal reading during a very confusing time. His words were not just answers, they were raah dikhane wali roshni. Today, I feel more at peace and confident in my decisions.",
    name: "Sameer",
    location: "Lucknow",
  },
  {
    rating: 5,
    text: "Black magic ka asar lag raha tha, lekin unki spiritual consulting ne mujhe himmat di aur cheezein behtar ho gayi.",
    name: "Khaleel",
    location: "Delhi",
  },
];

/** Client stories on a light card, one at a time, with the mandala as a motif. Light on purpose: it sits right after the dark mission band. */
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
    <section className="container-x" aria-label="What our clients say">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-paper px-6 py-9 sm:px-10 md:rounded-[1.75rem] md:px-12 md:py-11">
        <Image
          src="/najoomi-logo.png"
          alt=""
          width={500}
          height={500}
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 w-[240px] -translate-y-1/2 opacity-25 md:-right-[60px] md:w-[300px] md:opacity-100"
        />
        <div className="relative md:max-w-[560px] lg:max-w-[720px]">
          <div className="eyebrow">Reviews</div>
          <div ref={sliderRef} className="keen-slider mt-4">
            {testimonials.map((t) => (
              <figure key={t.name} className="keen-slider__slide">
                <Stars rating={t.rating} className="h-4 w-4" />
                <blockquote className="mt-3 font-display text-[1.4rem] font-medium leading-[1.35] text-primary sm:text-[1.6rem] md:text-[1.8rem]">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  {t.name}
                  {t.location ? <span className="font-normal text-mute"> · {t.location}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex gap-2" role="tablist" aria-label="Choose a testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => slider.current?.moveToIdx(i)}
                className={`h-2 cursor-pointer rounded-full transition-all ${current === i ? "w-7 bg-primary" : "w-2 bg-line-strong hover:bg-gold-light"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
