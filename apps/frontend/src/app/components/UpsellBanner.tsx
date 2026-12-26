import React from "react";
import Image from "next/image";

interface UpsellBannerProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

/** Closing call to action: a rounded deep-blue band with a serif line and a gold button. */
export default function UpsellBanner({
  title = "Begin Your Spiritual Journey Today",
  description = "Take the first step towards clarity, healing, and guidance with our authentic Islamic spiritual services",
  primaryCtaText = "Book a Consultation",
  primaryCtaHref = "/practitioners",
  secondaryCtaText = "Learn More About Our Services",
  secondaryCtaHref = "/services",
}: UpsellBannerProps) {
  return (
    <section className="night-band relative mt-16 w-full overflow-hidden rounded-[1.75rem] px-6 py-12 sm:px-12 md:mt-24 md:rounded-[2.25rem] md:px-[90px] md:py-[76px]">
      <Image
        src="/najoomi-logo.png"
        alt=""
        width={500}
        height={500}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/2 w-[300px] -translate-y-1/2 opacity-20 md:-right-[70px] md:w-[400px] md:opacity-100"
      />
      <div className="relative md:max-w-[600px] lg:max-w-[680px]">
        <h2 className="font-display text-[2rem] font-medium leading-[1.12] text-white sm:text-[2.5rem] md:text-[2.9rem]">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#c7d7e0] md:text-lg">{description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={primaryCtaHref} className="btn btn-gold">
            {primaryCtaText} <span aria-hidden="true">→</span>
          </a>
          <a href={secondaryCtaHref} className="btn btn-outline-light">
            {secondaryCtaText}
          </a>
        </div>
      </div>
    </section>
  );
}
