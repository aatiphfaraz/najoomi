import type { Metadata } from "next";
import PractitionerCard from "../../components/PractitionerCard";
import PractitionerCardMini from "../../components/PractitionerCardMini";
import PageHero from "../../components/ui/PageHero";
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
    <>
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
      <PageHero
        eyebrow="Faith-based counselling"
        title="Our Therapists"
        lead="Meet our licensed therapists, dedicated to your mental and emotional well-being with a blend of modern and spiritual techniques"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Practitioners", path: "/practitioners" },
          { name: "Najoomi therapists" },
        ]}
      />
      <section className="container-x py-12 md:py-12">
        {therapists.length === 0 ? (
          <p className="text-mute">No practitioners found.</p>
        ) : (
          <>
            <div className="grid auto-rows-fr gap-3 md:hidden">
              {therapists.map((p: Practitioner) => (
                <PractitionerCardMini key={p._id || p.name} {...p} />
              ))}
            </div>
            <div className="hidden auto-rows-fr gap-4 md:grid md:grid-cols-2 xl:grid-cols-4">
              {therapists.map((p: Practitioner) => (
                <PractitionerCard key={p._id || p.name} {...p} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
