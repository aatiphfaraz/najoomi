import Link from "next/link";
import ServicesSection from "./components/ServicesSection";
import HeroSection from "./components/HeroSection";
import MissionSection from "./components/MissionSection";
import PractitionersSection from "./components/PractitionersSection";
import TherapistsSection from "./components/TherapistsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import HowItWorks from "./components/HowItWorks";
import ResourcesTeaser from "./components/ResourcesTeaser";
import FAQAccordion from "./components/FAQAccordion";
import { HOME_FAQS } from "./constants/homeFaqs";
import { JsonLd, faqJsonLd } from "./lib/seo";

export default function HomePage() {
  return (
    <main className="relative flex flex-col items-stretch">
      <HeroSection />
      <ServicesSection />
      <PractitionersSection />
      <TherapistsSection />
      <HowItWorks />
      <MissionSection />
      <TestimonialsSection />

      <section className="container-x section-y grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-[90px]">
        <div>
          <div className="eyebrow mb-3">Good to know</div>
          <h2 className="h-section">Frequently Asked Questions</h2>
          <p className="lead mt-3">Can&apos;t find what you&apos;re looking for? We&apos;re happy to help.</p>
          <Link href="/contact" className="link-underline mt-7 inline-block">
            Contact us →
          </Link>
        </div>
        <FAQAccordion faqs={HOME_FAQS} showHeading={false} defaultOpen={0} />
      </section>

      <div className="border-t border-line">
        <ResourcesTeaser />
      </div>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
    </main>
  );
}
