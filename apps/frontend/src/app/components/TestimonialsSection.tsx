"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Stars } from "./PractitionerCard";

const testimonials = [
  {
    rating: 5,
    text: "The dream interpretation service was incredibly accurate. The practitioner explained the Islamic context behind my recurring dream and provided me with practical guidance that helped me find peace!",
    name: "Farah Khan",
    location: "Mumbai",
    initials: "FK"
  },
  {
    rating: 5,
    text: "I was going through a difficult time making a life-changing decision. The Istikhara guidance I received helped me find clarity and confidence in my choice. Truly blessed to have found this service!",
    name: "Ahmed Patel",
    location: "Hyderabad",
    initials: "AP"
  },
  {
    rating: 5,
    text: "The Ruqyah service helped my family during a time of spiritual difficulty. The practitioner was compassionate, knowledgeable, and provided us with ongoing support even after our session!",
    name: "Zainab Ali",
    location: "Delhi",
    initials: "ZA"
  }
];

/** Client stories on a deep-blue band, one at a time, with the mandala as a motif. */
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
      <div className="night-band relative overflow-hidden rounded-[1.75rem] px-6 py-12 sm:px-12 md:rounded-[2.25rem] md:px-[90px] md:py-[84px]">
        <Image
          src="/najoomi-logo.png"
          alt=""
          width={500}
          height={500}
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/2 w-[300px] -translate-y-1/2 opacity-25 md:-right-[70px] md:w-[440px] md:opacity-100"
        />
        <div className="relative md:max-w-[620px] lg:max-w-[700px]">
          <div className="eyebrow !text-[#f1d9a6]">Logon ke tajurbe</div>
          <div ref={sliderRef} className="keen-slider mt-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="keen-slider__slide">
                <Stars rating={t.rating} className="h-4 w-4" />
                <blockquote className="mt-4 font-display text-[1.6rem] font-medium leading-[1.32] sm:text-[2rem] md:text-[2.35rem]">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-6 text-[13px] uppercase tracking-[0.2em] text-[#f1d9a6]">
                  {t.name}
                  {t.location ? <span className="text-white/60"> · {t.location}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex gap-2" role="tablist" aria-label="Choose a testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => slider.current?.moveToIdx(i)}
                className={`h-2 cursor-pointer rounded-full transition-all ${current === i ? "w-7 bg-gold-bright" : "w-2 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
