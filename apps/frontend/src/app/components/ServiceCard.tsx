import Link from "next/link";
import React from "react";

interface ServiceCardProps {
  /** Kept for compatibility with the services data; the card shows the illustrated icon instead. */
  icon?: React.ReactNode;
  title: string;
  description: string;
  subTitle: string;
  href: string;
}

/** Horizontal service card: illustrated medallion, the visitor's question, service name, one-line description. */
export default function ServiceCard({ title, description, subTitle, href }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${href}`}
      className="card card-hover group grid h-full grid-cols-[76px_1fr] items-center gap-4 p-4 sm:grid-cols-[112px_1fr_40px] sm:gap-6 sm:px-7 sm:py-6"
    >
      <span
        aria-hidden="true"
        className="medallion h-[76px] w-[76px] sm:h-[112px] sm:w-[112px]"
        style={{ backgroundImage: `url(/art/icons/${href}.jpg)` }}
      />
      <span className="min-w-0">
        {subTitle && <span className="block text-[0.8rem] font-semibold leading-snug text-gold-deep sm:text-[0.9rem]">{subTitle}</span>}
        <span className="mt-1 block font-display text-[1.55rem] font-semibold leading-tight text-primary sm:text-[1.9rem]">{title}</span>
        <span className="mt-1.5 block text-[0.86rem] leading-relaxed text-mute sm:text-[0.94rem]">{description}</span>
      </span>
      <span
        aria-hidden="true"
        className="hidden h-10 w-10 items-center justify-center rounded-full border border-gold-light text-primary transition-colors group-hover:bg-primary group-hover:text-white group-hover:border-primary sm:flex"
      >
        →
      </span>
    </Link>
  );
}
