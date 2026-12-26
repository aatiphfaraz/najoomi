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
    <section className="mt-9 border-t border-line-strong pt-7 md:mt-11 md:pt-9">
      <h2 className="h-section mb-4 !text-[clamp(1.5rem,2.2vw,1.85rem)] md:mb-5">{heading}</h2>
      <ul className="grid auto-rows-fr gap-2.5 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="card card-hover group flex h-full flex-col !rounded-2xl px-4 py-3.5">
              <span className="line-clamp-2 font-display text-[1.15rem] font-semibold leading-[1.2] text-primary transition-colors group-hover:text-gold-deep">
                {link.title}
              </span>
              {link.description && (
                <span className="mt-1 line-clamp-1 text-[0.82rem] leading-snug text-mute">{link.description}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
