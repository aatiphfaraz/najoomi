import { allServices, Service } from "./services";

/**
 * Display order for services on the home page and the services page.
 * Islamic Counseling leads by choice. The next three follow Search Console demand
 * (Ilm-e-Adad and Quran Khani bring most search clicks; dream interpretation has the
 * third-most impressions). Anxiety and depression therapy sits second because it is the need
 * visitors write in about most. The rest keep the order they had in `allServices`.
 */
const PRIORITY = [
  "islamic-counseling",
  "anxiety-and-depression-therapy",
  "ilm-e-adad",
  "quran-khani-and-recitation",
  "islamic-dream-interpretation",
];

export const orderedServices: Service[] = [
  ...PRIORITY.map((id) => allServices.find((s) => s.href === id)).filter((s): s is Service => Boolean(s)),
  ...allServices.filter((s) => !PRIORITY.includes(s.href)),
];
