import { duas } from "../constants/duas";
import { liveArticles } from "../lib/publishing";
import { serviceInfo } from "../constants/services";
import { CONTACT_FAQS } from "../constants/contact";
import { absoluteUrl } from "../lib/seo";

// Static, rebuilt hourly so scheduled articles appear on their date.
export const revalidate = 3600;

/** /llms.txt – a plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const articles = liveArticles();
  const lines = [
    "# Najoomi",
    "",
    "> Najoomi (najoomi.in) is an online platform based in New Delhi, India that connects Muslims with verified Islamic spiritual guides (Najoomis) and faith-based therapists. Consultations are private, held online by video call, and rooted in the Quran and Sunnah.",
    "",
    "Najoomi offers Istikhara guidance, Ilm-e-Ramal readings, Ruqyah and spiritual cleansing, Islamic dream interpretation, personalised dua and Quranic healing, marriage and relationship guidance, and Islamic counseling. Sessions are booked online with a chosen practitioner and paid for securely.",
    "",
    "## Services",
    ...serviceInfo.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.id}`)}): ${s.description}`),
    "",
    "## Tools",
    `- [Ilm ul Adad Calculator](${absoluteUrl("/tools/ilm-ul-adad-calculator")}): Free Abjad calculator for the number of a name, a date of birth and name compatibility for marriage.`,
    "",
    "## Duas",
    `- [Duas for every need](${absoluteUrl("/resources/duas")}): Authentic duas from the Quran and Sunnah with Arabic, Roman transliteration, meaning in English and Hinglish, and source.`,
    ...duas.map((d) => `- [${d.title}](${absoluteUrl(`/resources/duas/${d.id}`)}): ${d.answer}`),
    "",
    "## Articles",
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(`/resources/${a.id}`)}): ${a.description}`),
    "",
    "## Practitioners",
    `- [All practitioners](${absoluteUrl("/practitioners")}): Overview of Najoomi's spiritual guides and therapists.`,
    `- [Najoomis](${absoluteUrl("/practitioners/najoomis")}): Islamic spiritual guides for Istikhara, Ramal, Ruqyah and dream interpretation.`,
    `- [Therapists](${absoluteUrl("/practitioners/therapists")}): Faith-based therapists and Islamic counselors.`,
    "",
    "## About and contact",
    `- [About Najoomi](${absoluteUrl("/about")}): Our story, mission and how practitioners are verified.`,
    `- [Contact](${absoluteUrl("/contact")}): Email najoomi.in@gmail.com. Based in New Delhi, India.`,
    `- [Privacy Policy](${absoluteUrl("/privacy-policy")})`,
    `- [Terms of Service](${absoluteUrl("/terms-of-service")})`,
    "",
    "## Common questions",
    ...CONTACT_FAQS.map((f) => `- ${f.question} ${f.answer}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
