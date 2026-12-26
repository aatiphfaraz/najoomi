import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Najoomi",
};

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/practitioners", label: "Practitioners" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main>
      <section className="night under-nav overflow-hidden">
        <div className="star-pattern" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-60"
          style={{ background: "radial-gradient(closest-side, #1c6c95, rgba(21,87,122,0))" }}
        />
        <div className="container-x relative flex flex-col items-center py-20 text-center md:py-32">
          <div className="eyebrow eyebrow-on-dark mb-5">Error 404</div>
          <h1 className="h-display max-w-3xl text-[2.6rem] text-white sm:text-5xl md:text-6xl">
            This page could <em className="text-gold-bright">not be found.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b9cbd6] md:text-lg">
            The page you are looking for may have moved or no longer exists.
          </p>
          <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
            <Link href="/" className="btn btn-gold">
              Back to home <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services" className="link-underline !text-white hover:!text-gold-bright">
              Explore all services
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="Helpful links" className="container-x py-12 md:py-16">
        <ul className="grid grid-cols-2 border-y border-line-strong md:grid-cols-4">
          {LINKS.map((l, i) => (
            <li
              key={l.href}
              className={`${i % 2 === 1 ? "border-l border-line-strong" : ""} ${i > 1 ? "border-t border-line-strong md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-line-strong" : ""}`}
            >
              <Link
                href={l.href}
                className="group flex items-center justify-between gap-3 px-4 py-6 font-display text-[1.45rem] font-semibold text-primary transition-colors hover:text-gold-deep md:px-7 md:py-8 md:text-[1.7rem]"
              >
                {l.label}
                <span aria-hidden="true" className="font-sans text-base text-gold transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
