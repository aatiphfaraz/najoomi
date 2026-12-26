import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Article from "../../components/Article";
import RelatedLinks from "../../components/RelatedLinks";
import { getLiveArticle, liveArticles } from "../../lib/publishing";
import { serviceInfo } from "../../constants/services";
import {
    JsonLd,
    ORGANIZATION_ID,
    SITE_NAME,
    WEBSITE_ID,
    absoluteUrl,
    breadcrumbJsonLd,
    faqJsonLd,
    toIsoDate,
} from "../../lib/seo";

type Params = { params: Promise<{ id: string }> };

// A scheduled article (future date) returns 404 until its date; the hourly rebuild then publishes it.
// Must be a literal for Next.js to read it; keep in step with the hourly publishing check in lib/publishing.ts.
export const revalidate = 3600;

// Pre-render every published article at build time.
export function generateStaticParams() {
    return liveArticles().map((article) => ({ id: article.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { id } = await params;
    const article = getLiveArticle(id);
    if (!article) {
        return {
            title: "Article Not Found | Najoomi",
            description: "This article could not be found.",
            robots: { index: false, follow: true },
        };
    }
    const url = absoluteUrl(`/resources/${article.id}`);
    const image = absoluteUrl(article.image);
    const publishedTime = toIsoDate(article.date);
    const modifiedTime = toIsoDate(article.updated) ?? publishedTime;
    return {
        title: `${article.title} | ${SITE_NAME}`,
        description: article.description,
        keywords: article.keywords
            ? article.keywords.split(",").map((k) => k.trim()).filter(Boolean)
            : undefined,
        category: article.category,
        authors: [{ name: "Najoomi Editorial Team", url: absoluteUrl("/about") }],
        alternates: { canonical: url },
        openGraph: {
            title: article.title,
            description: article.description,
            url,
            type: "article",
            siteName: SITE_NAME,
            locale: "en_IN",
            images: [{ url: image, alt: article.title }],
            publishedTime,
            modifiedTime,
            section: "Islamic spirituality",
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.description,
            images: [image],
        },
    };
}

export default async function Page({ params }: Params) {
    const { id } = await params;
    const article = getLiveArticle(id);
    if (!article) return notFound();

    const url = absoluteUrl(`/resources/${article.id}`);
    const isoDate = toIsoDate(article.date);
    const isoUpdated = toIsoDate(article.updated);
    const formatDate = (iso: string) =>
        new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    const displayDate = isoDate
        ? new Date(isoDate).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
        : article.date;
    const otherArticles = liveArticles()
        .filter((a) => a.id !== article.id)
        .slice(0, 3)
        .map((a) => ({ href: `/resources/${a.id}`, title: a.title, description: a.description }));
    const services = serviceInfo
        .slice(0, 6)
        .map((s) => ({ href: `/services/${s.id}`, title: s.title, description: s.description }));

    return (
        <>
            <Article
                title={article.title}
                description={article.description}
                image={article.image}
                contentBody={article.contentBody}
                faqs={article.faqs}
                date={displayDate}
                updatedDate={isoUpdated ? formatDate(isoUpdated) : undefined}
                isoUpdated={isoUpdated}
                isoDate={isoDate}
                eyebrow={(article.category || "").split(",")[0].trim() || undefined}
            >
                <RelatedLinks heading="Keep Reading" links={otherArticles} />
                <RelatedLinks heading="Get Personal Guidance" links={services} />
            </Article>
            {article.faqs && article.faqs.length > 0 && <JsonLd data={faqJsonLd(article.faqs)} />}
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    "@id": `${url}#article`,
                    mainEntityOfPage: { "@type": "WebPage", "@id": url },
                    headline: article.title,
                    description: article.description,
                    image: [absoluteUrl(article.image)],
                    datePublished: isoDate,
                    dateModified: isoUpdated ?? isoDate,
                    author: {
                        "@type": "Organization",
                        "@id": ORGANIZATION_ID,
                        name: SITE_NAME,
                        url: absoluteUrl("/about"),
                    },
                    publisher: { "@id": ORGANIZATION_ID },
                    isPartOf: { "@id": WEBSITE_ID },
                    articleSection: article.category,
                    keywords: article.keywords,
                    inLanguage: "en-IN",
                    url,
                }}
            />
            <JsonLd
                data={breadcrumbJsonLd([
                    { name: "Home", path: "/" },
                    { name: "Resources", path: "/resources" },
                    { name: article.title, path: `/resources/${article.id}` },
                ])}
            />
        </>
    );
}
