"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/practitioners", label: "Practitioners" },
  { href: "/tools/ilm-ul-adad-calculator", label: "Adad Calculator" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export default function NavbarV2() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || "/";

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="sticky top-0 z-50 w-full bg-night-950/95 backdrop-blur-md border-b border-gold-light/25 text-[#d6e3ea]">
      <div className="container-x flex h-[68px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="Najoomi Home">
          <Image
            width={76}
            height={76}
            src="/najoomi-logo.png"
            alt="Najoomi logo"
            className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-45"
          />
          <span className="font-display text-[1.7rem] font-semibold leading-none tracking-wide text-white">Najoomi</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden min-[1078px]:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative px-3.5 py-2 text-[0.92rem] font-medium tracking-wide transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright rounded-md ${
                  isActive(link.href) ? "text-white" : ""
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span aria-hidden="true" className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-gold-bright" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden min-[1078px]:block">
          <Link href="/practitioners" className="btn btn-gold btn-sm">
            Book a Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="min-[1078px]:hidden flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/50 text-[#f6efe0]"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 9h14M5 15h14" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="min-[1078px]:hidden absolute left-0 top-full w-full border-b border-gold-light/25 bg-night-950 animate-fade-in">
          <ul className="container-x flex flex-col py-3">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS].map(({ href, label }) => (
              <li key={href} className="border-b border-white/10 last:border-0">
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-3.5 font-display text-2xl ${isActive(href) ? "text-gold-bright" : "text-white"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-4 pb-3">
              <Link href="/practitioners" onClick={() => setMenuOpen(false)} className="btn btn-gold w-full">
                Book a Consultation
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
