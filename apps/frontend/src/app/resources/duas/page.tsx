import type { Metadata } from "next";
import DuaTile from "../../components/DuaTile";
import PageHero from "../../components/ui/PageHero";
import { duas } from "../../constants/duas";
import { JsonLd, SITE_NAME, absoluteUrl, breadcrumbJsonLd } from "../../lib/seo";

const TITLE = "Duas for Every Need: Arabic, Transliteration and Meaning";
const DESCRIPTION =
  "Authentic duas from the Quran and Sunnah for anxiety, nazar, shifa, rizq, marriage, exams, parents, forgiveness, hardship and travel, with source and meaning.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  keywords: ["dua", "duas", "dua in english", "dua with meaning", "ki dua", "dua in roman english", "quranic duas", "masnoon dua"],
  alternates: { canonical: absoluteUrl("/resources/duas") },
  openGraph: { title: TITLE, description: DESCRIPTION, url: absoluteUrl("/resources/duas"), type: "website", siteName: SITE_NAME, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function DuasPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/resources/duas"),
          url: absoluteUrl("/resources/duas"),
          name: TITLE,
          description: DESCRIPTION,
          inLanguage: "en-IN",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: duas.map((dua, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: dua.title,
              url: absoluteUrl(`/resources/duas/${dua.id}`),
            })),
          },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Duas", path: "/resources/duas" },
        ])}
      />
      <PageHero
        eyebrow="Duas"
        title="Duas for Every Need"
        lead="Authentic duas from the Quran and Sunnah for everyday needs. Each one has the Arabic, a Roman transliteration, the meaning in English and Hinglish, and its source."
        crumbs={[{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }, { name: "Duas" }]}
      />
      <section className="container-x py-9 md:py-12">
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {duas.map((dua) => (
            <DuaTile key={dua.id} dua={dua} layout="stack" />
          ))}
        </div>
        <p className="mt-7 max-w-2xl text-[0.9rem] leading-relaxed text-mute">
          The Arabic text of each dua is taken from its source: the Quran, or a named hadith collection with its number. Dua goes alongside
          practical effort and, where needed, medical or professional help.
        </p>
      </section>
    </>
  );
}
