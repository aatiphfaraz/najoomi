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
    <section className="bg-white/80 rounded-3xl p-6 border border-[#fde68a]/60 mt-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-[#15577a] mb-6">{heading}</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block h-full rounded-xl border border-[#b6894a]/20 bg-white/70 px-4 py-3 hover:bg-[#fde68a]/20 transition"
            >
              <span className="block font-semibold text-[#15577a]">{link.title}</span>
              {link.description && (
                <span className="block text-sm text-gray-600 mt-1 line-clamp-2">{link.description}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
