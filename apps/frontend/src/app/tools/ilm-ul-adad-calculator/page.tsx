import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "./Calculator";
import PageHero from "../../components/ui/PageHero";
import FAQAccordion from "../../components/FAQAccordion";
import RelatedLinks from "../../components/RelatedLinks";
import { ABJAD_TABLE } from "../../lib/abjad";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../../lib/seo";

const PATH = "/tools/ilm-ul-adad-calculator";
const TITLE = "Ilm ul Adad Calculator by Name & Date of Birth (Free, Abjad) | Najoomi";
const DESCRIPTION =
  "Free Ilm ul Adad calculator: find the Abjad number of any name in Arabic, Urdu or English, your birth number, and a name compatibility check for marriage.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "ilm ul adad calculator",
    "ilm ul adad calculator by date of birth",
    "ilm ul adad calculator for marriage",
    "abjad calculator",
    "ilm e adad calculator",
    "name adad calculator",
    "Islamic numerology calculator",
    "ilm e jafar calculator",
  ],
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    siteName: "Najoomi",
    type: "website",
    locale: "en_IN",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

const FAQS = [
  {
    question: "How does the Ilm ul Adad calculator work?",
    answer:
      "It uses the Abjad system, in which each of the 28 Arabic letters has a fixed number from 1 to 1000. The calculator adds the values of every letter in the name to give its Adad (total), then adds the digits of that total until a single root number from 1 to 9 remains.",
  },
  {
    question: "How do I calculate Ilm ul Adad by date of birth?",
    answer:
      "Add every digit of the full date of birth, then keep adding the digits of the result until one digit is left. For 17 May 1990: 1+7+0+5+1+9+9+0 = 32, and 3+2 = 5, so the birth number is 5.",
  },
  {
    question: "Can I type my name in English?",
    answer:
      "Yes, but the result is an approximation. Arabic does not write short vowels and has letters such as Ayn that English cannot show, so an English spelling cannot give the exact Abjad value. For an accurate number, type the name in Arabic or Urdu script.",
  },
  {
    question: "How is Ilm ul Adad used for marriage compatibility?",
    answer:
      "Traditionally the Adad of both names, and often the mothers' names, are calculated and compared. This calculator shows each name's number and how the two root numbers relate. It is a tool for reflection, not a verdict: Islam asks you to decide through Istikhara, consultation with family and looking at a person's deen and character.",
  },
  {
    question: "What is the Adad of Bismillah, Allah and Muhammad?",
    answer:
      "In the Abjad system, Bismillah ir-Rahman ir-Rahim (بسم الله الرحمن الرحيم) adds up to 786, Allah (الله) to 66 and Muhammad (محمد) to 92.",
  },
  {
    question: "Is Ilm ul Adad allowed in Islam?",
    answer:
      "The Abjad numerals themselves are simply a historical way of writing numbers with letters, used by Muslim scholars for dates and chronograms. Scholars differ on using numbers for spiritual reflection, and they agree that claiming to know the unseen or predict the future through numbers is not permitted. Najoomi offers Ilm-e-Adad only as a reflective aid alongside dua and Istikhara.",
  },
  {
    question: "Is this calculator free, and is my name stored?",
    answer:
      "The calculator is free. The calculation runs in your own browser, and the names and dates you type are not stored or sent to Najoomi.",
  },
];

export default function IlmUlAdadCalculatorPage() {
  return (
    <main className="relative">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${absoluteUrl(PATH)}#app`,
          name: "Ilm ul Adad Calculator",
          url: absoluteUrl(PATH),
          description: DESCRIPTION,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@id": ORGANIZATION_ID },
          isPartOf: { "@id": WEBSITE_ID },
        }}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Ilm ul Adad Calculator", path: PATH },
        ])}
      />

      <PageHero
        align="center"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Ilm-e-Adad", path: "/services/ilm-e-adad" },
          { name: "Calculator" },
        ]}
        title={<>Ilm ul Adad Calculator by Name &amp; Date of Birth</>}
        lead={
          <>
            Enter a name in Arabic, Urdu or English to get its <strong className="font-semibold text-white">Adad</strong> (Abjad value) and root number.
            Add a date of birth for the birth number, or switch to <strong className="font-semibold text-white">marriage compatibility</strong> to compare two names.
          </>
        }
      />

      <div className="container-x pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="mx-auto max-w-4xl">
          <Calculator />
        </div>

        <div className="mx-auto max-w-3xl">
          <article className="prose-najoomi mt-14 md:mt-20 [&>h2:first-child]:mt-0">
            <h2>What is Ilm ul Adad?</h2>
            <p>
              Ilm ul Adad (علم الاعداد), also written Ilm-e-Adad, means &ldquo;the knowledge of numbers&rdquo;. It is built on the{" "}
              <strong>Abjad numerals</strong>, an old system in which each of the 28 Arabic letters stands for a number.
              The letters are arranged in the order <em>Abjad, Hawwaz, Hutti, Kalaman, Sa&rsquo;fas, Qarashat, Thakhadh, Dazagh</em>,
              and their values run from 1 (Alif) to 1000 (Ghayn). Before Indian-Arabic digits became common, this was how
              numbers were written, and Muslim scholars and poets used it for centuries to record dates in chronograms.
            </p>
            <p>
              The Adad of a word is simply the sum of its letters. The best-known example is <strong>786</strong>, the total of
              <span dir="rtl"> بسم الله الرحمن الرحيم</span>, which many Muslims in South Asia write at the top of letters and documents.
            </p>

            <h2>How to calculate the Adad of a name</h2>
            <ol>
              <li>Write the name in Arabic or Urdu script, as it is actually spelled.</li>
              <li>Look up each letter in the Abjad table below and note its value.</li>
              <li>Add the values together. This total is the name&rsquo;s Adad.</li>
              <li>Add the digits of the total until one digit remains. This is the root number.</li>
            </ol>
            <p>
              Example: <span dir="rtl">محمد</span> is Mim (40) + Ha (8) + Mim (40) + Dal (4) = <strong>92</strong>. Then 9 + 2 = 11 and 1 + 1 = <strong>2</strong>.
              A doubled letter (shadda) is counted once, and short vowels are not counted because they are not written as letters.
            </p>

            <h2>Abjad table: the value of each Arabic letter</h2>
            <div className="card mb-6 mt-5 overflow-x-auto !rounded-2xl">
              <table className="w-full border-collapse text-left text-[0.95rem] leading-normal">
                <caption className="sr-only">Abjad numeral values of the 28 Arabic letters</caption>
                <thead>
                  <tr className="bg-sand text-[0.72rem] uppercase tracking-[0.18em] text-gold-deep">
                    <th scope="col" className="px-4 py-3 font-semibold sm:px-6">Letter</th>
                    <th scope="col" className="px-4 py-3 font-semibold sm:px-6">Name</th>
                    <th scope="col" className="px-4 py-3 font-semibold sm:px-6">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {ABJAD_TABLE.map((row) => (
                    <tr key={row.letter} className="border-t border-line">
                      <td className="px-4 py-2 text-left text-xl text-primary sm:px-6" dir="rtl">{row.letter}</td>
                      <td className="px-4 py-2 text-ink sm:px-6">{row.name}</td>
                      <td className="px-4 py-2 font-display text-xl font-semibold text-primary sm:px-6">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Urdu and Persian letters take the value of the Arabic letter they come from: <span dir="rtl">پ</span> as Ba (2),{" "}
              <span dir="rtl">چ</span> as Jim (3), <span dir="rtl">ڈ</span> as Dal (4), <span dir="rtl">ٹ</span> as Ta (400),{" "}
              <span dir="rtl">ڑ</span> as Ra (200), <span dir="rtl">ژ</span> as Zay (7) and <span dir="rtl">گ</span> as Kaf (20).
            </p>

            <h2>Ilm ul Adad by date of birth</h2>
            <p>
              For a date of birth, add every digit of the day, month and year, then reduce the result to one digit.
              Someone born on 17 May 1990 has 1+7+0+5+1+9+9+0 = 32, and 3+2 = <strong>5</strong>. Practitioners read the name number
              and the birth number together, since the name is something you were given and the date is something you were not.
            </p>

            <h2>Ilm ul Adad for marriage compatibility</h2>
            <p>
              Families in the subcontinent have long used name numbers when considering a proposal. The usual method takes the Adad of
              both names, often together with the mothers&rsquo; names, and compares them. The calculator above shows both totals,
              their root numbers and how those roots relate.
            </p>
            <p>
              Treat the result as a prompt for reflection, never as a ruling on whether a marriage will succeed. The Prophet ﷺ taught
              us to look at a person&rsquo;s <strong>deen and character</strong>, to consult, and to pray <Link href="/services/istikhara-guidance">Istikhara</Link>.
              If you would like a practitioner to look at your situation properly, you can{" "}
              <Link href="/services/marriage-and-relationship-guidance">book marriage guidance</Link> or an{" "}
              <Link href="/services/ilm-e-adad">Ilm-e-Adad reading</Link>.
            </p>

            <h2>A word of caution</h2>
            <p>
              Only Allah knows the unseen. Numbers do not decide your rizq, your marriage or your future, and no calculator can.
              Najoomi presents Ilm ul Adad as a traditional reflective practice, to be used alongside dua, effort and trust in Allah.
            </p>
          </article>

          <FAQAccordion faqs={FAQS} />

          <RelatedLinks
            heading="Related Guidance"
            links={[
              { href: "/services/ilm-e-adad", title: "Ilm-e-Adad Reading", description: "A personal Islamic numerology reading with a practitioner." },
              { href: "/services/marriage-and-relationship-guidance", title: "Marriage & Relationship Guidance", description: "Faith-based guidance for proposals, nikah and married life." },
              { href: "/services/baby-naming", title: "Baby Naming", description: "Meaningful Islamic names chosen with care." },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
