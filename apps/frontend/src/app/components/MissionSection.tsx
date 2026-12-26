import Arch from "./ui/Arch";

const STATS = [
  { value: "1000+", label: "Consultations" },
  { value: "12+", label: "Years Experience" },
  { value: "100%", label: "Authentic Guidance" },
];

export default function MissionSection() {
  return (
    <section className="container-x section-y grid items-center gap-12 md:grid-cols-[1fr_340px] lg:grid-cols-[1fr_424px] lg:gap-24">
      <div>
        <div className="eyebrow mb-3">Hamara maqsad</div>
        <h2 className="h-section">Guidance Rooted in Faith</h2>
        <p className="lead mt-5 max-w-[580px]">
          Najoomi is a new beginning — a platform built to serve the Muslim ummah with trusted, Qurani-led spiritual services. From Istikhara to Ruqyah, dream interpretation to roohani healing, we connect you with knowledgeable and compassionate guides rooted in Islamic tradition
        </p>
        <p className="mt-4 max-w-[580px] text-[0.97rem] leading-relaxed text-mute">
          Wherever you are, you now have a space to seek clarity, healing, and divine direction — all from the comfort of your home, with sincerity and faith at the core
        </p>
        <dl className="mt-9 flex">
          {STATS.map((s, i) => (
            <div key={s.label} className={`${i > 0 ? "border-l border-line-strong pl-6 sm:pl-10" : ""} pr-6 sm:pr-10`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold leading-tight text-primary sm:text-[2.9rem]">{s.value}</dd>
              <dd className="text-[13px] text-mute">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mx-auto w-[260px] md:w-full">
        <Arch src="/art/night-arch.jpg" alt="A crescent moon in a night sky above a distant dome" width={400} height={520} gap={12} stroke="#b6894a" />
      </div>
    </section>
  );
}
