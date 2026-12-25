import { Metadata } from "next";
import { CONTACT_FAQS } from "../constants/contact";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";

const TITLE = "Contact Najoomi | Book or Ask About an Islamic Consultation";
const DESCRIPTION =
  "Contact Najoomi for help booking an online Islamic spiritual consultation, questions about our practitioners, payments or rescheduling. We reply by email.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/contact"),
    siteName: "Najoomi",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": absoluteUrl("/contact"),
          url: absoluteUrl("/contact"),
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
        }}
      />
      <JsonLd data={faqJsonLd(CONTACT_FAQS)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      {children}
    </>
  );
}
