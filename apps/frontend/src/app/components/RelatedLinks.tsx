import Link from "next/link";

export interface RelatedLink {
  href: string;
  title: string;
  description?: string;
}

/** Internal-link block shown under service and article pages. */
export default function RelatedLinks({ heading, links }: { heading: string; links: RelatedLink[] }) {
  if (links.length === 0) return null;
  return (
    <section className="mt-14 border-t border-line-strong pt-10 md:mt-20 md:pt-14">
      <h2 className="h-section mb-6 !text-[clamp(1.9rem,3.4vw,2.6rem)] md:mb-8">{heading}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-[22px] lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="card card-hover group flex h-full flex-col p-5 sm:p-6">
              <span className="block font-display text-[1.35rem] font-semibold leading-[1.22] text-primary transition-colors group-hover:text-gold-deep sm:text-[1.45rem]">
                {link.title}
              </span>
              {link.description && (
                <span className="mt-2 block text-[0.9rem] leading-relaxed text-mute line-clamp-2">{link.description}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
