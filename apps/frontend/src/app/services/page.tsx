import ServiceCard from "../components/ServiceCard";
import PageHero from "../components/ui/PageHero";
import { serviceInfo } from "../constants/services";
import { orderedServices } from "../constants/serviceOrder";
import { JsonLd, absoluteUrl, breadcrumbJsonLd } from "../lib/seo";

const STEPS = [
  {
    title: "Book Your Session",
    text: "Choose your preferred practitioner and service, select an available time slot, and complete your booking",
  },
  {
    title: "Share Your Concerns",
    text: "Fill out a brief questionnaire to help your practitioner understand your specific situation and needs",
  },
  {
    title: "Consultation Session",
    text: "Connect with your practitioner via video call at your scheduled time for personalized guidance",
  },
  {
    title: "Follow-up Support",
    text: "Receive a summary of your session, recommended practices, and options for follow-up consultations if needed",
  },
];

// Hairlines between the steps: stacked on phones, 2 x 2 on tablets, one row on desktop.
const STEP_BORDERS = [
  "sm:pr-8",
  "border-t border-line-strong sm:border-t-0 sm:border-l sm:pl-8 lg:pr-8",
  "border-t border-line-strong sm:pr-8 lg:border-t-0 lg:border-l lg:pl-8",
  "border-t border-line-strong sm:border-l sm:pl-8 lg:border-t-0",
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Najoomi Islamic spiritual services",
          itemListElement: serviceInfo.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: absoluteUrl(`/services/${service.id}`),
          })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />

      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Services" }]}
        title="Islamic Spiritual Services"
        lead="Explore our comprehensive range of spiritual and wellness services designed to guide, heal, and empower you"
      />

      <section className="container-x pt-10 md:pt-16" aria-label="All services">
        <div className="grid auto-rows-fr gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {orderedServices.map((service) => (
            <ServiceCard key={service.title} icon={service.icon} title={service.title} description={service.description} subTitle={service.subTitle} href={service.href} />
          ))}
        </div>
      </section>

      {/* Consultation Process Section */}
      <section className="container-x pt-10 md:pt-14">
        <h2 className="h-section mb-7 md:mb-10">How Our Consultation Process Works</h2>
        <ol className="grid border-y border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className={`py-8 md:py-10 ${STEP_BORDERS[i]}`}>
              <span className="font-display text-[2.75rem] italic leading-none text-gold-light">0{i + 1}</span>
              <h3 className="mt-2 text-[1.7rem] font-semibold leading-tight text-primary">{step.title}</h3>
              <p className="mt-1.5 text-[0.97rem] leading-relaxed text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
