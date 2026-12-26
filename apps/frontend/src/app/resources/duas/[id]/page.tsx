import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import DuaBlock from "../../../components/DuaBlock";
import DuaTile from "../../../components/DuaTile";
import FAQAccordion from "../../../components/FAQAccordion";
import PageHero from "../../../components/ui/PageHero";
import { duas, getDua } from "../../../constants/duas";
import { JsonLd, ORGANIZATION_ID, SITE_NAME, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../../../lib/seo";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return duas.map((dua) => ({ id: dua.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const dua = getDua(id);
  if (!dua) {
    return { title: "Dua Not Found | Najoomi", description: "This dua could not be found.", robots: { index: false, follow: true } };
  }
  const url = absoluteUrl(`/resources/duas/${dua.id}`);
  // Kept short so the search phrase is not cut off in results; the description carries "Arabic, transliteration, meaning".
  const title = `${dua.title} (${dua.hinglishTitle})`;
  return {
    title: `${title} | ${SITE_NAME}`,
    description: dua.description,
    keywords: dua.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    category: "Duas",
    alternates: { canonical: url },
    openGraph: {
      title,
      description: dua.description,
      url,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_IN",
      publishedTime: dua.date,
      modifiedTime: dua.date,
      section: "Duas",
    },
    twitter: { card: "summary_large_image", title, description: dua.description },
  };
}

function Steps({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-[1.4rem] font-semibold text-primary">{title}</h2>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[0.97rem] leading-relaxed text-ink">
            <span aria-hidden="true" className="mt-[0.15rem] text-gold">✦</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function DuaPage({ params }: Params) {
  const { id } = await params;
  const dua = getDua(id);
  if (!dua) return notFound();

  const url = absoluteUrl(`/resources/duas/${dua.id}`);
  const others = duas.filter((d) => d.id !== dua.id).slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow={dua.hinglishTitle}
        title={dua.title}
        lead={dua.answer}
        crumbs={[{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }, { name: "Duas", path: "/resources/duas" }]}
      />

      <article className="container-x py-8 md:py-11">
        {/* Phones: one column in reading order. Desktop: the dua on the left, guidance in a sticky side panel. */}
        <div className="mx-auto grid max-w-[760px] gap-6 md:gap-8 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-10 lg:gap-y-9">
          <div className="flex flex-col gap-6 md:gap-8 lg:col-start-1 lg:row-start-1">
            <DuaBlock dua={dua.primary} />
            {dua.more.map((extra) => (
              <DuaBlock key={extra.source} dua={extra} heading={extra.heading} />
            ))}
          </div>

          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--nav-h)+1.25rem)]">
              <div className="grid gap-7 border-y border-line-strong py-7 md:grid-cols-2 md:gap-10 lg:card lg:grid-cols-1 lg:gap-6 lg:border lg:border-line lg:p-6">
                <Steps title="When to read it" items={dua.when} />
                <Steps title="How to make this dua" items={dua.how} />
              </div>
              <p className="border-l-2 border-gold-light pl-4 text-[0.97rem] leading-relaxed text-ink">{dua.note}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <Link href={dua.service.href} className="btn btn-blue">
                  {dua.service.label} <span aria-hidden="true">→</span>
                </Link>
                <Link href="/resources/duas" className="link-underline self-start sm:self-auto lg:self-center">
                  All duas
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-start-1 lg:row-start-2">
            <FAQAccordion faqs={dua.faqs} showHeading={false} />
          </div>

          <section className="border-t border-line-strong pt-7 lg:col-span-2 lg:row-start-3">
            <h2 className="h-section mb-4 !text-[clamp(1.5rem,2.2vw,1.85rem)]">More duas</h2>
            <div className="grid auto-rows-fr gap-2.5 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
              {others.map((other) => (
                <DuaTile key={other.id} dua={other} />
              ))}
            </div>
          </section>
        </div>
      </article>

      <JsonLd data={faqJsonLd(dua.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${url}#article`,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          headline: dua.title,
          alternativeHeadline: dua.hinglishTitle,
          description: dua.description,
          abstract: dua.answer,
          datePublished: dua.date,
          dateModified: dua.date,
          author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: absoluteUrl("/about") },
          publisher: { "@id": ORGANIZATION_ID },
          isPartOf: { "@id": WEBSITE_ID },
          articleSection: "Duas",
          keywords: dua.keywords,
          inLanguage: "en-IN",
          citation: [dua.primary.source, ...dua.more.map((m) => m.source)],
          url,
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Duas", path: "/resources/duas" },
          { name: dua.title, path: `/resources/duas/${dua.id}` },
        ])}
      />
    </>
  );
}
