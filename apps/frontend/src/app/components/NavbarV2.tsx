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

/** Surfaces that count as "dark" for the navbar: it reads light text over these and dark text elsewhere. */
const DARK_SURFACES = ".night, .night-band, footer, [data-nav-dark]";

export default function NavbarV2() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Every page opens on a dark header, so start dark and at the top.
  const [onDark, setOnDark] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const pathname = usePathname() || "/";

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // The bar is translucent and takes its tone from whatever is scrolling underneath it.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const nav = document.getElementById("site-nav");
      const h = nav?.offsetHeight ?? 64;
      // Sample the page just below the bar: that is what is about to pass behind it.
      const el = document.elementFromPoint(window.innerWidth / 2, h + 2);
      setOnDark(!!el?.closest(DARK_SURFACES));
      setAtTop(window.scrollY < 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const dark = onDark || menuOpen;

  const surface = menuOpen
    ? "bg-night-950 border-gold-light/25"
    : dark
      ? atTop
        ? "bg-transparent border-transparent"
        : "bg-night-950/55 border-gold-light/20 backdrop-blur-xl backdrop-saturate-150"
      : "bg-cream/70 border-line-strong/70 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_30px_-18px_rgba(21,87,122,0.45)]";

  return (
    <nav
      id="site-nav"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color,box-shadow] duration-300 ${surface} ${
        dark ? "text-[#d6e3ea]" : "text-ink/80"
      }`}
    >
      <div className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="Najoomi Home">
          <Image
            width={72}
            height={72}
            src="/najoomi-logo.png"
            alt="Najoomi logo"
            className="h-8 w-8 object-contain transition-transform duration-500 group-hover:rotate-45"
          />
          <span
            className={`font-display text-[1.55rem] font-semibold leading-none tracking-wide transition-colors duration-300 ${
              dark ? "text-white" : "text-primary"
            }`}
          >
            Najoomi
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden min-[1078px]:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-[0.9rem] font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright ${
                    dark ? "hover:text-white" : "hover:text-primary"
                  } ${active ? (dark ? "text-white" : "text-primary") : ""}`}
                >
                  {link.label}
                  {active && <span aria-hidden="true" className="absolute left-3 right-3 -bottom-0.5 h-px bg-gold-light" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden min-[1078px]:block">
          <Link href="/practitioners" className={`btn btn-sm ${dark ? "btn-gold" : "btn-blue"}`}>
            Book a Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`min-[1078px]:hidden flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            dark ? "border-gold-light/50 text-[#f6efe0]" : "border-primary/35 text-primary"
          }`}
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
        <div className="min-[1078px]:hidden absolute left-0 top-full w-full border-b border-gold-light/25 bg-night-950 text-[#d6e3ea] animate-fade-in">
          <ul className="container-x flex flex-col py-2">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS].map(({ href, label }) => (
              <li key={href} className="border-b border-white/10 last:border-0">
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-3 font-display text-[1.35rem] ${isActive(href) ? "text-gold-bright" : "text-white"}`}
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
