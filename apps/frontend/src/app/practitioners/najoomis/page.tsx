import type { Metadata } from "next";
import PractitionerCard from "../../components/PractitionerCard";
import { Practitioner } from "../../constants/practitioners";
import { JsonLd, ORGANIZATION_ID, absoluteUrl, breadcrumbJsonLd } from "../../lib/seo";

export const metadata: Metadata = {
  title: "Najoomi Spiritual Guides | Certified Najoomis for Islamic Guidance",
  description:
    "Explore our team of certified Najoomis, experts in Islamic spiritual guidance and esoteric sciences. Book a session for dream interpretation, ruqyah, and more.",
  keywords: [
    "Najoomi", "Najoomis", "Islamic spiritual guidance", "dream interpretation", "ruqyah", "esoteric sciences", "Islamic counseling", "spiritual guides"
  ],
  openGraph: {
    title: "Najoomi Spiritual Guides | Certified Najoomis for Islamic Guidance",
    description:
      "Explore our team of certified Najoomis, experts in Islamic spiritual guidance and esoteric sciences. Book a session for dream interpretation, ruqyah, and more.",
    url: "https://www.najoomi.in/practitioners/najoomis",
    siteName: "Najoomi",
    type: "website",
    images: ["/opengraph-image"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Najoomi Spiritual Guides | Certified Najoomis for Islamic Guidance",
    description:
      "Explore our team of certified Najoomis, experts in Islamic spiritual guidance and esoteric sciences. Book a session for dream interpretation, ruqyah, and more."
  }
};

export default async function NajoomiPage() {
  // Fetch practitioners from API (server component)
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/practitioners?type=najoomi`, { cache: 'no-store' });
  const data = await res.json();
  const najoomis = (data?.practitioners || []).sort((a: any, b: any) => {
    if ((b.starPractitioner ? 1 : 0) !== (a.starPractitioner ? 1 : 0)) {
      return (b.starPractitioner ? 1 : 0) - (a.starPractitioner ? 1 : 0);
    }
    return (b.rating || 0) - (a.rating || 0);
  });

  return (
    <section className="w-full py-12 flex flex-col items-center ">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Najoomi spiritual guides",
          itemListElement: najoomis
            .filter((p: Practitioner) => p._id !== "coming-soon")
            .map((p: Practitioner, index: number) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Person",
                name: p.name,
                jobTitle: p.title,
                image: p.image ? absoluteUrl(p.image) : undefined,
                knowsAbout: p.specialties,
                worksFor: { "@id": ORGANIZATION_ID },
              },
            })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Practitioners", path: "/practitioners" },
          { name: "Najoomi spiritual guides", path: "/practitioners/najoomis" },
        ])}
      />
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight drop-shadow-lg">Our Najoomis</h1>
      <p className="mb-10 text-gray-700 text-center max-w-2xl">
        Explore our team of certified Najoomis, experts in Islamic spiritual guidance and esoteric sciences
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {najoomis.map((p: Practitioner) => (
          <PractitionerCard key={p._id || p.name} {...p} />
        ))}
      </div>
    </section>
  );
}
