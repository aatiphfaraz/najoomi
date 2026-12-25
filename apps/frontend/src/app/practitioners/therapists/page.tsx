import type { Metadata } from "next";
import PractitionerCard from "../../components/PractitionerCard";
import { Practitioner } from "../../constants/practitioners";
import { JsonLd, ORGANIZATION_ID, absoluteUrl, breadcrumbJsonLd } from "../../lib/seo";

export const metadata: Metadata = {
  title: "Najoomi Therapists | Licensed Islamic Therapists & Counselors",
  description:
    "Meet our licensed therapists, dedicated to your mental and emotional well-being with a blend of modern and spiritual techniques. Book a session for faith-based therapy and counseling.",
  keywords: [
    "Najoomi", "Islamic therapists", "faith-based therapy", "mental health", "Islamic counseling", "licensed therapists", "Muslim counselors", "spiritual therapy"
  ],
  openGraph: {
    title: "Najoomi Therapists | Licensed Islamic Therapists & Counselors",
    description:
      "Meet our licensed therapists, dedicated to your mental and emotional well-being with a blend of modern and spiritual techniques. Book a session for faith-based therapy and counseling.",
    url: "https://www.najoomi.in/practitioners/therapists",
    siteName: "Najoomi",
    type: "website",
    images: ["/opengraph-image"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Najoomi Therapists | Licensed Islamic Therapists & Counselors",
    description:
      "Meet our licensed therapists, dedicated to your mental and emotional well-being with a blend of modern and spiritual techniques. Book a session for faith-based therapy and counseling."
  }
};

export default async function TherapistsPage() {
  // Fetch therapists from API (server component)
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/practitioners?type=therapist`, { cache: 'no-store' });
  const data = await res.json();
  const therapists = (data?.practitioners || []).sort((a: any, b: any) => {
    if ((b.starPractitioner ? 1 : 0) !== (a.starPractitioner ? 1 : 0)) {
      return (b.starPractitioner ? 1 : 0) - (a.starPractitioner ? 1 : 0);
    }
    return (b.rating || 0) - (a.rating || 0);
  });

  return (
    <section className="w-full py-12 flex flex-col items-center">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Najoomi therapists",
          itemListElement: therapists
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
          { name: "Najoomi therapists", path: "/practitioners/therapists" },
        ])}
      />
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight drop-shadow-lg">Our Therapists</h1>
      <p className="mb-10 text-gray-700 text-center max-w-2xl">
        Meet our licensed therapists, dedicated to your mental and emotional well-being with a blend of modern and spiritual techniques
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {therapists.map((p: Practitioner) => (
          <PractitionerCard key={p._id || p.name} {...p} />
        ))}
      </div>
    </section>
  );
}

