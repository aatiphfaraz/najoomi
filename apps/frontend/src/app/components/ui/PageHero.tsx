import React from "react";
import Link from "next/link";

interface Crumb {
  name: string;
  path?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "left" | "center";
}

/**
 * Dark-blue header band used at the top of every inner page.
 * Renders the page's single <h1>.
 */
export default function PageHero({ eyebrow, title, lead, crumbs, children, align = "left" }: PageHeroProps) {
  const centered = align === "center";
  return (
    <header className="night under-nav overflow-hidden">
      <div className="star-pattern star-pattern-fade" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60"
        style={{ background: "radial-gradient(closest-side, #1c6c95, rgba(21,87,122,0))" }}
      />
      <span aria-hidden="true" className="sparkle absolute right-[12%] top-10 text-gold-bright text-lg">✦</span>
      <span aria-hidden="true" className="sparkle absolute right-[26%] bottom-10 hidden text-gold-bright text-xs sm:block" style={{ animationDelay: "1.5s" }}>✧</span>
      <div className={`container-x relative pt-7 pb-9 md:pt-9 md:pb-12 ${centered ? "text-center flex flex-col items-center" : ""}`}>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-[#9fb6c3]">
            <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${centered ? "justify-center" : ""}`}>
              {crumbs.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2">
                  {i > 0 && <span className="text-gold-light">/</span>}
                  {c.path ? (
                    <Link href={c.path} className="hover:text-white transition-colors">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-[#d6e3ea]" aria-current="page">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <div className="eyebrow eyebrow-on-dark mb-3">{eyebrow}</div>}
        <h1 className="h-display max-w-3xl text-[2.1rem] text-white sm:text-[2.5rem] md:text-[3rem]">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-[0.97rem] leading-relaxed text-[#b9cbd6] md:text-base">{lead}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}
