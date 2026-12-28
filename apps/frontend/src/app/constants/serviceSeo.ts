/**
 * Search-result titles and descriptions for the service pages that already
 * get impressions, written around the queries Search Console reports for each.
 * Only the <title>, meta description and social cards use these; the heading
 * and body copy on the page come from services.tsx and are left as they are.
 */
export const serviceSeo: Record<string, { title: string; description: string }> = {
  // Queries: "quran khani at home", "quran khani", "what is quran khani", "qurankhani".
  // The service is online only, so "at home" means joining from home.
  "quran-khani-and-recitation": {
    title: "Quran Khani at Home by Video Call: Book Online",
    description:
      "Quran Khani is a complete recitation of the Quran for barakah or isal-e-sawab. Book trained hafiz and qaris online and join from home by video or audio call.",
  },
  // Queries: "what is adad in islam", "ilm e adad in islam", "ilm e adad", "ilm ul adad".
  "ilm-e-adad": {
    title: "Ilm-e-Adad in Islam: What Is Adad (Ilm ul Adad)?",
    description:
      "Ilm-e-Adad, or Ilm ul Adad, uses the Abjad system, where each Arabic letter has a number. See how the Adad of a name and date of birth is worked out, and book a session.",
  },
  // Queries: "islamic dream interpretation online", "islamic dream interpretation", "islamic dream meaning".
  "islamic-dream-interpretation": {
    title: "Islamic Dream Interpretation Online: Share Your Dream",
    description:
      "Share your dream and get an Islamic dream interpretation online, drawing on the Quran, hadith and the approach of classical scholars such as Ibn Sirin.",
  },
};
