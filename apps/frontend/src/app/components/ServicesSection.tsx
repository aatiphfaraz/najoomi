import ServiceCard from "./ServiceCard";
import SectionHeading from "./ui/SectionHeading";
import { orderedServices } from "../constants/serviceOrder";

/** Home page services: the six highest-priority ones, with a link to the full list. On phones they show two at a time; swiping brings the next two. */
export default function ServicesSection() {
  const featured = orderedServices.slice(0, 6);
  return (
    <section className="container-x pt-10 md:pt-14">
      <SectionHeading
        title="Our Services"
        lead="Explore our spiritual services, asli Islamic tareeqe se, guidance, healing aur clarity paayein"
        action={{ href: "/services", label: `View all ${orderedServices.length} services` }}
      />
      <div className="hscroll-2 md:grid md:auto-rows-fr md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {featured.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            subTitle={service.subTitle}
            href={service.href}
          />
        ))}
      </div>
    </section>
  );
}
