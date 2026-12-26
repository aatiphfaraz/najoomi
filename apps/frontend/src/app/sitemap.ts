import { MetadataRoute } from "next";
import { duas } from "./constants/duas";
import { liveArticles } from "./lib/publishing";
import { serviceInfo } from "./constants/services";
import { absoluteUrl, toIsoDate } from "./lib/seo";

// Rebuilt hourly so scheduled articles enter the sitemap on their date.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = liveArticles();
  const latestArticleDate = articles
    .map((article) => toIsoDate(article.date))
    .filter((date): date is string => Boolean(date))
    .sort()
    .pop();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/tools/ilm-ul-adad-calculator"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/practitioners"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/practitioners/najoomis"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/practitioners/therapists"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/resources"), lastModified: latestArticleDate, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/resources/duas"), lastModified: duas[0]?.date, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/privacy-policy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms-of-service"), changeFrequency: "yearly", priority: 0.2 },
  ];

  // Real content dates only: a lastModified that changes on every build teaches crawlers to ignore it.
  const serviceRoutes: MetadataRoute.Sitemap = serviceInfo.map((service) => ({
    url: absoluteUrl(`/services/${service.id}`),
    lastModified: toIsoDate(service.date),
    changeFrequency: "monthly",
    priority: 0.9,
    images: [absoluteUrl(service.image)],
  }));

  const resourceRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`/resources/${article.id}`),
    lastModified: toIsoDate(article.updated) ?? toIsoDate(article.date),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [absoluteUrl(article.image)],
  }));

  const duaRoutes: MetadataRoute.Sitemap = duas.map((dua) => ({
    url: absoluteUrl(`/resources/duas/${dua.id}`),
    lastModified: dua.date,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...duaRoutes, ...resourceRoutes];
}
