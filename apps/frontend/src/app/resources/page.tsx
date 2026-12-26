import Image from "next/image";
import Link from "next/link";
import DuaTile from "../components/DuaTile";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import { duas } from "../constants/duas";
import { liveArticles } from "../lib/publishing";
import { JsonLd, ORGANIZATION_ID, absoluteUrl, breadcrumbJsonLd, toIsoDate } from "../lib/seo";

// Rebuilt hourly so a scheduled article appears on its date without a deploy.
// Must be a literal for Next.js to read it; keep in step with the hourly publishing check in lib/publishing.ts.
export const revalidate = 3600;

/** "2026-12-25" and "January 10, 2026" both read as "25 December 2026"; anything unparseable is shown as written. */
function displayDate(date?: string) {
    const iso = toIsoDate(date);
    return iso
        ? new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
        : date;
}

export default function ResourcesPage() {
    const articles = liveArticles();

    return (
        <>
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "Blog",
                    "@id": absoluteUrl("/resources"),
                    url: absoluteUrl("/resources"),
                    name: "Najoomi Resources",
                    description: "Articles and guides on Islamic spirituality, emotional wellbeing and faith-based healing.",
                    publisher: { "@id": ORGANIZATION_ID },
                    inLanguage: "en-IN",
                    blogPost: articles.map((article) => ({
                        "@type": "BlogPosting",
                        headline: article.title,
                        description: article.description,
                        url: absoluteUrl(`/resources/${article.id}`),
                        datePublished: toIsoDate(article.date),
                        image: absoluteUrl(article.image),
                    })),
                }}
            />
            <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />

            <PageHero
                eyebrow="Resources"
                title="Resources & Knowledge"
                lead="Explore our collection of articles, guides, and insights on Islamic spiritual practices, dream interpretation, and personal development"
                crumbs={[{ name: "Home", path: "/" }, { name: "Resources" }]}
            />

            {/* Duas: one compact tile per need */}
            <section className="container-x pt-9 md:pt-11">
                <SectionHeading
                    title="Duas for Every Need"
                    lead="From the Quran and Sunnah, with Arabic, Roman transliteration and meaning in English and Hinglish"
                    action={{ href: "/resources/duas", label: "View all duas" }}
                />
                <div className="hscroll [--hscroll-w:70%] md:grid md:auto-rows-fr md:grid-cols-3 md:gap-4 lg:grid-cols-5">
                    {duas.map((dua) => (
                        <DuaTile key={dua.id} dua={dua} layout="stack" />
                    ))}
                </div>
            </section>

            {/* Articles: compact rows, newest first */}
            <section className="container-x pt-10 md:pt-12">
                <SectionHeading title="Articles" lead="Guides and explanations from the Najoomi team" />
                <ul className="grid auto-rows-fr gap-3 md:grid-cols-2 md:gap-4">
                    {articles.map((article) => {
                        const tag = (article.category || "").split(",")[0].trim();
                        return (
                            <li key={article.id}>
                                <Link href={`/resources/${article.id}`} className="card card-hover group flex h-full items-center gap-4 !rounded-2xl p-3 pr-4">
                                    <span className="relative block h-[84px] w-[112px] shrink-0 overflow-hidden rounded-xl bg-[#09435d] sm:h-[92px] sm:w-[132px]">
                                        <Image src={article.image} alt="" fill sizes="132px" className="object-cover" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="eyebrow block !text-[0.64rem] !tracking-[0.18em]">
                                            {tag}
                                            {tag && displayDate(article.date) ? " · " : ""}
                                            <span className="font-normal normal-case tracking-normal text-mute">{displayDate(article.date)}</span>
                                        </span>
                                        <span className="mt-1 block font-display text-[1.15rem] font-semibold leading-[1.2] text-primary transition-colors group-hover:text-gold-deep sm:text-[1.25rem]">
                                            {article.title}
                                        </span>
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </>
    );
}
