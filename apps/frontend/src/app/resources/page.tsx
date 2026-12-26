import Image from "next/image";
import Link from "next/link";
import { articles } from "../constants/articles";
import ArticleCard from "../components/ArticleCard";
import PageHero from "../components/ui/PageHero";
import { JsonLd, ORGANIZATION_ID, absoluteUrl, breadcrumbJsonLd, toIsoDate } from "../lib/seo";

/** "2026-12-25" and "January 10, 2026" both read as "25 December 2026"; anything unparseable is shown as written. */
function displayDate(date?: string) {
    const iso = toIsoDate(date);
    return iso
        ? new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
        : date;
}

export default function ResourcesPage() {
    const featured = articles[0];
    const featuredTag = (featured.category || "").split(",")[0].trim();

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

            <div className="container-x pt-12 md:pt-12">
                {/* Featured article */}
                <section aria-label="Featured article">
                    <Link
                        href={`/resources/${featured.id}`}
                        className="card card-hover group grid overflow-hidden lg:grid-cols-2"
                    >
                        <span className="relative block aspect-[3/2] overflow-hidden bg-[#09435d] lg:aspect-auto lg:min-h-[420px]">
                            <Image
                                src={featured.image}
                                alt={featured.title}
                                fill
                                priority
                                sizes="(min-width: 1024px) 600px, 100vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                        </span>
                        <span className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                            <span className="eyebrow !tracking-[0.22em]">
                                Featured Article{featuredTag && <span className="text-mute"> · {featuredTag}</span>}
                            </span>
                            <h2 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.15] text-primary transition-colors group-hover:text-gold-deep md:text-[2.5rem]">
                                {featured.title}
                            </h2>
                            <span className="lead mt-4 block">{featured.description}</span>
                            <span className="mt-4 block text-sm text-mute">{displayDate(featured.date)}</span>
                            <span className="link-underline mt-7 self-start">Read article →</span>
                        </span>
                    </Link>
                </section>

                {/* All other articles */}
                <section aria-label="More articles" className="mt-14 border-t border-line pt-12 md:mt-12 md:pt-16">
                    <div className="grid auto-rows-fr gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
                        {articles.slice(1).map((r) => (
                            <ArticleCard
                                key={r.id}
                                id={r.id}
                                title={r.title}
                                image={r.image}
                                category={r.category}
                                description={r.description}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}
