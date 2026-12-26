import Image from "next/image";

const STATS = [
  { value: "1000+", label: "Consultations" },
  { value: "12+", label: "Years Experience" },
  { value: "100%", label: "Authentic Guidance" },
];

/** Mission statement on a night-sky band: the artwork is the section's background, not a separate picture. */
export default function MissionSection() {
  return (
    <section className="container-x section-y">
      <div className="night relative overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem]">
        <Image
          src="/art/mission-night.jpg"
          alt=""
          fill
          sizes="(min-width: 1200px) 1120px, 100vw"
          className="object-cover object-[72%_center] md:object-[82%_center]"
        />
        {/* Keeps the text readable over the sky on every screen size */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-night-950/85 via-night-950/60 to-night-950/20 md:bg-gradient-to-r md:from-night-950/90 md:via-night-950/55 md:to-transparent"
        />
        <div className="relative px-6 py-9 sm:px-10 md:max-w-[640px] md:px-12 md:py-12">
          <h2 className="h-section !text-white">Guidance Rooted in Faith</h2>
          <p className="mt-3.5 text-[0.97rem] leading-relaxed text-[#cfdde5]">
            Najoomi is a new beginning — a platform built to serve the Muslim ummah with trusted, Qurani-led spiritual services. From Istikhara to Ruqyah, dream interpretation to roohani healing, we connect you with knowledgeable and compassionate guides rooted in Islamic tradition
          </p>
          <p className="mt-3 hidden text-[0.9rem] leading-relaxed text-[#b9cbd6] sm:block">
            Wherever you are, you now have a space to seek clarity, healing, and divine direction — all from the comfort of your home, with sincerity and faith at the core
          </p>
          <dl className="mt-6 flex">
            {STATS.map((s, i) => (
              <div key={s.label} className={`${i > 0 ? "border-l border-gold-light/35 pl-5 sm:pl-8" : ""} pr-5 sm:pr-8`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[1.9rem] font-semibold leading-tight text-white sm:text-[2.3rem]">{s.value}</dd>
                <dd className="text-[12px] text-[#b9cbd6]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
