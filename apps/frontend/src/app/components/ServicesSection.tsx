import ServiceCard from "./ServiceCard";
import SectionHeading from "./ui/SectionHeading";
import { allServices } from "../constants/services";

/** Home page services: the first six, with a link to the full list. */
export default function ServicesSection() {
  const featured = allServices.slice(0, 6);
  return (
    <section className="container-x pt-14 pb-4 md:pt-24">
      <SectionHeading
        eyebrow="Hamari khidmaat"
        title={
          <>
            Jo dil mein hai,
            <br />
            wahin se shuru kijiye
          </>
        }
        action={{ href: "/services", label: `View all ${allServices.length} services` }}
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-[22px]">
        {featured.map((service, i) => (
          // Four on phones, six from tablet up.
          <div key={service.title} className={i >= 4 ? "hidden md:block" : ""}>
          <ServiceCard
            title={service.title}
            description={service.description}
            subTitle={service.subTitle}
            href={service.href}
          />
          </div>
        ))}
      </div>
    </section>
  );
}
