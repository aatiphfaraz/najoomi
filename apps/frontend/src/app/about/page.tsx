import React from "react";
import type { Metadata } from "next";
import UpsellBanner from "../components/UpsellBanner";
import PageHero from "../components/ui/PageHero";
import Arch from "../components/ui/Arch";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd } from "../lib/seo";

const ABOUT_TITLE = "About Najoomi | Our Story, Mission & Verified Islamic Practitioners";
const ABOUT_DESCRIPTION =
  "Najoomi was created to make authentic, compassionate Islamic guidance accessible. Learn about our mission, our values and how we verify every spiritual guide and therapist.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  openGraph: {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: absoluteUrl("/about"),
    siteName: "Najoomi",
    type: "website",
    locale: "en_IN",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: ABOUT_TITLE, description: ABOUT_DESCRIPTION, images: ["/opengraph-image"] },
};

const VALUES = [
  { title: "Authenticity", text: "Rooted in Quran, Sunnah, and established Islamic scholarship" },
  { title: "Insight", text: "Blending tradition with modern understanding for relevant guidance" },
  { title: "Community", text: "Serving the needs of a diverse, global Muslim community" },
  { title: "Compassion", text: "Approaching every individual with empathy and respect" },
];

const COMMITMENTS = [
  "Practitioners vetted for Islamic orthodoxy & compassion",
  "Personalized, confidential, and respectful service",
  "Continuous training & quality assurance",
  "Easy access to resources & support",
];

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": absoluteUrl("/about"),
          url: absoluteUrl("/about"),
          name: ABOUT_TITLE,
          description: ABOUT_DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
          inLanguage: "en-IN",
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <PageHero
        eyebrow="About Najoomi"
        crumbs={[{ name: "Home", path: "/" }, { name: "About" }]}
        title={
          <>
            Our Story <span>– The Heart Behind Najoomi</span>
          </>
        }
      />

      {/* Story */}
      <section className="container-x section-y grid items-start gap-12 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_400px] lg:gap-24">
        <div className="max-w-[640px]">
          <p className="lead !text-[1.15rem]">
            <strong className="font-semibold text-primary">Najoomi</strong> began with a heartfelt need — the kind that lives quietly in Muslim homes. In times of uncertainty, illness, heartbreak, or spiritual unease, we often turn to Allah for answers. But finding <strong className="font-semibold text-primary">authentic, inclusive, and compassionate Islamic guidance</strong> isn&rsquo;t always easy.
          </p>
          <p className="mt-8 border-l-2 border-gold-light pl-5 font-display text-[1.75rem] font-medium leading-snug text-primary md:text-[2rem]">
            Najoomi was created to change that.
          </p>
          <div className="mt-8 space-y-5 text-[1.02rem] leading-[1.8] text-mute">
            <p>
              We’re building a <strong className="font-semibold text-primary">sanctuary for the global Muslim community</strong> — a digital home for those seeking clarity through the Qur’an, Sunnah, and roohani healing. Whether you’re looking for ruqyah for protection, istikhara guidance, Islamic dream interpretation, personalized duas, or counsel from experienced Islamic psychologists — Najoomi is here to help.
            </p>
            <p>
              Our team includes <strong className="font-semibold text-primary">qualified scholars, spiritual healers, and faith-based counsellors</strong>, each dedicated to offering solutions rooted in deen, not fear.
            </p>
            <p>
              We welcome Muslims from all walks of life, across all sects, with open hearts and sincere intentions. Every service on Najoomi is halal, spiritually sound, and tailored to your unique need — from baby naming to life path guidance.
            </p>
          </div>
        </div>
        <div className="mx-auto w-[240px] md:sticky md:top-28 md:w-full">
          <Arch src="/art/night-arch.jpg" alt="A crescent moon in a night sky above a distant dome" width={400} height={520} gap={12} stroke="#b6894a" />
        </div>
      </section>

      {/* Closing words of the story */}
      <section className="container-x">
        <div className="night overflow-hidden rounded-[1.75rem] px-6 py-12 text-center sm:px-12 md:py-16">
          <div className="star-pattern" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow eyebrow-on-dark !tracking-[0.2em]">
              At our core, Najoomi is more than a platform
            </p>
            <p className="mt-6 font-display text-[1.7rem] italic leading-[1.35] text-white md:text-[2.3rem]">
              It’s a movement back to the heart of Islam.<br />
              To the soul of connection.<br />
              <span className="text-gold-bright">And to Guidance Beyond Boundaries.</span>
            </p>
            <div className="mx-auto mt-8 h-px w-16 bg-gold-light/60" aria-hidden="true" />
            <p className="mt-8 text-base leading-relaxed text-[#b9cbd6] md:text-lg">
              “A sanctuary for every seeker of faith, clarity, and healing.”
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-x section-y">
        <div className="grid border-y border-line-strong md:grid-cols-2">
          <div className="py-9 md:py-12 md:pr-12">
            <h2 className="text-[1.9rem] font-semibold leading-tight text-primary md:text-[2.2rem]">Our Mission</h2>
            <p className="lead mt-3">At Najoomi, our mission is to walk beside every Muslim on their spiritual journey — offering heartfelt guidance, healing, and clarity through the timeless wisdom of the Quran, Sunnah, and sincere care.</p>
          </div>
          <div className="border-t border-line-strong py-9 md:border-l md:border-t-0 md:py-12 md:pl-12">
            <h2 className="text-[1.9rem] font-semibold leading-tight text-primary md:text-[2.2rem]">Our Vision</h2>
            <p className="lead mt-3">Najoomi aims to build a trusted sanctuary of Islamic healing and guidance, where every Muslim across beliefs finds roohani clarity, emotional peace, and spiritual alignment through Quran, Sunnah, and compassion.</p>
          </div>
        </div>
      </section>

      {/* What Guides Our Work */}
      <section className="container-x">
        <h2 className="h-section mb-8 md:mb-11">What Guides Our Work</h2>
        <ol className="grid border-y border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <li
              key={v.title}
              className={`py-7 lg:py-10 ${i > 0 ? "border-t border-line-strong" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"} ${i > 1 ? "lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i < 3 ? "lg:pr-8" : ""}`}
            >
              <span aria-hidden="true" className="font-display text-[2.25rem] italic leading-none text-gold-light">0{i + 1}</span>
              <h3 className="mt-2 text-[1.6rem] font-semibold leading-tight text-primary">{v.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">{v.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Team & Commitment */}
      <section className="container-x grid auto-rows-fr gap-4 pt-10 md:grid-cols-2 md:gap-6 md:pt-14">
        <div className="card p-7 md:p-10">
          <h2 className="text-[1.75rem] font-semibold leading-tight text-primary md:text-[2rem]">Team Behind Najoomi</h2>
          <p className="mt-4 text-[0.98rem] leading-[1.75] text-mute">Najoomi is powered by a diverse team of qualified Islamic scholars, spiritual healers, and faith-based professionals. We are united by our commitment to confidentiality, compassion, and authentic guidance. Every member is carefully vetted to ensure you receive support rooted in Islamic tradition, modern expertise, and genuine care—while your privacy always comes first.</p>
        </div>
        <div className="card p-7 md:p-10">
          <h2 className="text-[1.75rem] font-semibold leading-tight text-primary md:text-[2rem]">Our Commitment to Quality</h2>
          <ul className="mt-5 divide-y divide-line">
            {COMMITMENTS.map((c) => (
              <li key={c} className="flex items-start gap-3 py-3 text-[0.98rem] leading-relaxed text-ink first:pt-0 last:pb-0">
                <svg aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-x pb-10 md:pb-14">
        <UpsellBanner />
      </div>
    </main>
  );
}
