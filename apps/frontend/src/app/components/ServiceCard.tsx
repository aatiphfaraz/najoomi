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

/** Compact service card: illustrated medallion, the visitor's question, service name, short description. */
export default function ServiceCard({ title, description, subTitle, href }: ServiceCardProps) {
  return (
    <Link href={`/services/${href}`} className="card card-hover group flex h-full items-center gap-4 p-4 lg:p-[1.15rem]">
      <span
        aria-hidden="true"
        className="medallion h-16 w-16 !shadow-[0_0_0_4px_var(--color-paper),0_0_0_5px_var(--color-gold-light)] lg:h-[72px] lg:w-[72px]"
        style={{ backgroundImage: `url(/art/icons/${href}.jpg)` }}
      />
      <span className="min-w-0">
        {subTitle && <span className="line-clamp-1 text-[0.78rem] font-semibold leading-snug text-gold-deep">{subTitle}</span>}
        <span className="mt-0.5 block font-display text-[1.4rem] font-semibold leading-tight text-primary transition-colors group-hover:text-gold-deep">
          {title}
        </span>
        <span className="mt-1 line-clamp-2 text-[0.84rem] leading-snug text-mute">{description}</span>
      </span>
    </Link>
  );
}
