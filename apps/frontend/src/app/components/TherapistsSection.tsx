import GuidesSection from "./GuidesSection";

export default function TherapistsSection() {
  return (
    <GuidesSection
      type="therapist"
      eyebrow="Faith-based counselling"
      title="Our Therapists"
      lead="Meet our licensed therapists, combining psychology and Islamic values for your well-being"
      viewAll={{ href: "/practitioners/therapists", label: "View all Therapists" }}
      tone="paper"
    />
  );
}
