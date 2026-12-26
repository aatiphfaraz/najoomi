
import type { Metadata } from "next";
import PractitionerStandardsGrid from "../components/PractitionerStandardsGrid";

export const metadata: Metadata = {
  title: "Najoomi Practitioners | Authentic Islamic Spiritual Guides",
  description:
    "Meet Najoomi's certified practitioners for dream interpretation, ruqyah, and Islamic spiritual counseling. Book a session with trusted scholars and healers.",
  keywords: [
    "Najoomi", "Islamic practitioners", "spiritual guides", "dream interpretation", "ruqyah", "istikhara", "Islamic counseling", "faith-based guidance", "Najoomi practitioners"
  ],
  openGraph: {
    title: "Najoomi Practitioners | Authentic Islamic Spiritual Guides",
    description:
      "Meet Najoomi's certified practitioners for dream interpretation, ruqyah, and Islamic spiritual counseling. Book a session with trusted scholars and healers.",
    url: "https://www.najoomi.in/practitioners",
    siteName: "Najoomi",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Najoomi Practitioners | Authentic Islamic Spiritual Guides",
    description:
      "Meet Najoomi's certified practitioners for dream interpretation, ruqyah, and Islamic spiritual counseling. Book a session with trusted scholars and healers."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative flex flex-col items-stretch">
      {children}
      <PractitionerStandardsGrid />
    </main>
  );
}
