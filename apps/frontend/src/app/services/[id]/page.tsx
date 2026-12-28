import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Article from "../../components/Article";
import RelatedLinks from "../../components/RelatedLinks";
import { serviceInfo } from "../../constants/services";
import { serviceExtras } from "../../constants/serviceExtras";
import { serviceSeo } from "../../constants/serviceSeo";
import { liveArticles } from "../../lib/publishing";
import { ServicePageTracker } from "../../components/ServicePageTracker";
import {
    JsonLd,
    ORGANIZATION_ID,
    SITE_NAME,
    WEBSITE_ID,
    absoluteUrl,
    breadcrumbJsonLd,
    faqJsonLd,
} from "../../lib/seo";

type Params = { params: Promise<{ id: string }> };

// Pre-render every service page at build time.
// Must be a literal for Next.js to read it; keep in step with the hourly publishing check in lib/publishing.ts.
export const revalidate = 3600;

export function generateStaticParams() {
    return serviceInfo.map((service) => ({ id: service.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { id } = await params;
    const service = serviceInfo.find((r) => r.id === id);
    if (!service) {
        return {
            title: "Service Not Found | Najoomi",
            description: "This service could not be found.",
            robots: { index: false, follow: true },
        };
    }
    const url = absoluteUrl(`/services/${service.id}`);
    const image = absoluteUrl(service.image);
    const keywords = service.keywords
        ? service.keywords.split(",").map((k) => k.trim()).filter(Boolean)
        : [service.title, "Najoomi", "Islamic guidance", "online consultation"];
    const seoTitle = serviceSeo[service.id]?.title ?? service.title;
    const seoDescription = serviceSeo[service.id]?.description ?? service.description;
    return {
        title: `${seoTitle} | ${SITE_NAME}`,
        description: seoDescription,
        keywords,
        category: "Islamic spiritual guidance",
        alternates: { canonical: url },
        openGraph: {
            title: seoTitle,
            description: seoDescription,
            url,
            type: "website",
            siteName: SITE_NAME,
            locale: "en_IN",
            images: [{ url: image, alt: service.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: seoTitle,
            description: seoDescription,
            images: [image],
        },
    };
}

export default async function ServiceDetailPage({ params }: Params) {
    const { id } = await params;

    const service = serviceInfo.find((r) => r.id === id);
    if (!service) return notFound();

    const url = absoluteUrl(`/services/${service.id}`);
    const otherServices = serviceInfo
        .filter((s) => s.id !== service.id)
        .slice(0, 6)
        .map((s) => ({ href: `/services/${s.id}`, title: s.title, description: s.description }));
    const relatedArticles = liveArticles()
        .slice(0, 3)
        .map((a) => ({ href: `/resources/${a.id}`, title: a.title, description: a.description }));

    return (
        <>
            <ServicePageTracker
                serviceId={service.id}
                serviceTitle={service.title}
                serviceCategory={service.category}
            />
            <Article
                title={service.title}
                description={service.description}
                image={service.image}
                contentBody={
                    <>
                        {service.contentBody}
                        {serviceExtras[service.id]}
                    </>
                }
                faqs={service.faqs}
                backHref="/services"
                eyebrow={service.category}
                cta={{ href: "/practitioners", label: "Book a Consultation" }}
            >
                <RelatedLinks heading="Explore Other Services" links={otherServices} />
                <RelatedLinks heading="Read More From Najoomi" links={relatedArticles} />
            </Article>
            {service.faqs && service.faqs.length > 0 && <JsonLd data={faqJsonLd(service.faqs)} />}
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    "@id": `${url}#service`,
                    name: service.title,
                    description: service.description,
                    image: [absoluteUrl(service.image)],
                    url,
                    serviceType: "Islamic spiritual guidance",
                    category: "Islamic spiritual guidance",
                    provider: { "@id": ORGANIZATION_ID },
                    areaServed: "Worldwide",
                    availableChannel: {
                        "@type": "ServiceChannel",
                        serviceUrl: absoluteUrl("/practitioners"),
                        name: "Online video consultation",
                    },
                    inLanguage: ["en", "hi", "ur"],
                }}
            />
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    "@id": url,
                    url,
                    name: service.title,
                    description: service.description,
                    isPartOf: { "@id": WEBSITE_ID },
                    about: { "@id": `${url}#service` },
                    primaryImageOfPage: absoluteUrl(service.image),
                    inLanguage: "en-IN",
                }}
            />
            <JsonLd
                data={breadcrumbJsonLd([
                    { name: "Home", path: "/" },
                    { name: "Services", path: "/services" },
                    { name: service.title, path: `/services/${service.id}` },
                ])}
            />
        </>
    );
}
