import GuidesSection from "./GuidesSection";

export default function PractitionersSection() {
  return (
    <GuidesSection
      type="najoomi"
      eyebrow="Spiritual guides"
      title="Our Najoomis"
      lead="Meet our expert spiritual guides, trained in Islamic wisdom to offer authentic guidance and support"
      viewAll={{ href: "/practitioners/najoomis", label: "View all Najoomis" }}
    />
  );
}
