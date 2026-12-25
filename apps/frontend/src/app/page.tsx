import ServicesSection from "./components/ServicesSection";
import HeroSection from "./components/HeroSection";
import MissionSection from "./components/MissionSection";
import PractitionersSection from "./components/PractitionersSection";
import TherapistsSection from "./components/TherapistsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQAccordion from "./components/FAQAccordion";
import { HOME_FAQS } from "./constants/homeFaqs";
import { JsonLd, faqJsonLd } from "./lib/seo";

export default function HomePage() {
  return (
    <main className="relative min-h-[60vh] flex flex-col items-stretch justify-start bg-black/70">
      <HeroSection />
      <ServicesSection />
      <PractitionersSection />
      <TherapistsSection />
      <MissionSection />
      <TestimonialsSection />
      <section className="bg-gradient-to-br from-white to-[#F1E1C6] px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <FAQAccordion faqs={HOME_FAQS} />
        </div>
      </section>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
    </main>
  );
}
