import React from "react";

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const standards = [
  {
    icon: (
      <svg {...iconProps}>
        <path d="M12 7v14" />
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      </svg>
    ),
    title: 'Authentic Islamic Knowledge',
    description: 'All our practitioners have formal education in Islamic sciences from recognized institutions and continue their studies through established scholarly networks'
  },
  {
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: 'Extensive Experience',
    description: 'Every practitioner has a minimum of 5 years of experience providing spiritual guidance and has demonstrated a track record of positive client outcomes'
  },
  {
    icon: (
      <svg {...iconProps}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: 'Ethical Standards',
    description: 'Our practitioners adhere to a strict code of ethics that ensures client confidentiality, respectful practice, and guidance that aligns with authentic Islamic teachings'
  },
  {
    icon: (
      <svg {...iconProps}>
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
        <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
      </svg>
    ),
    title: 'Continued Learning',
    description: 'We require all practitioners to engage in ongoing education to refine their skills and deepen their knowledge in their areas of specialization'
  },
];

/** Four practitioner standards as hairline-topped columns. A self-contained, full-width section. */
const PractitionerStandardsGrid: React.FC = () => (
  <section className="w-full border-t border-line">
    <div className="container-x section-y">
      <h2 className="h-section mb-8 md:mb-11">Our Practitioner Standards</h2>
      <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-12">
        {standards.map((std) => (
          <li key={std.title} className="border-t border-line-strong pt-7">
            <span className="block text-gold">{std.icon}</span>
            <h3 className="mt-4 text-[1.6rem] font-semibold leading-tight text-primary">{std.title}</h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-mute">{std.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default PractitionerStandardsGrid;
