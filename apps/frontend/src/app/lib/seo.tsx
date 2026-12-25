import React from "react";

export const SITE_URL = "https://www.najoomi.in";
export const SITE_NAME = "Najoomi";
export const SITE_LOGO = `${SITE_URL}/najoomi-logo.png`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Turns a site-relative path ("/about") into an absolute URL on the canonical host. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Parses the mixed date formats used in content ("May 15, 2025", "2025-05-15") into ISO 8601. */
export function toIsoDate(date?: string): string | undefined {
  if (!date) return undefined;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

/** Renders a JSON-LD structured data block. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: "Najoomi.in",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: SITE_LOGO, width: 512, height: 512 },
  image: SITE_LOGO,
  description:
    "Najoomi connects Muslims with verified Islamic spiritual guides and faith-based therapists for online consultations: Istikhara, Ilm-e-Ramal, Ruqyah, dream interpretation, personalised dua and Islamic counseling.",
  email: "najoomi.in@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  knowsLanguage: ["en", "hi", "ur"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "najoomi.in@gmail.com",
    availableLanguage: ["English", "Hindi", "Urdu"],
    url: `${SITE_URL}/contact`,
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: "Najoomi.in",
  description:
    "Authentic Islamic spiritual guidance and faith-based therapy, online.",
  inLanguage: "en-IN",
  publisher: { "@id": ORGANIZATION_ID },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
