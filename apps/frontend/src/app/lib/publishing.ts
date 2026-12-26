import { articles } from "../constants/articles";
import { toIsoDate } from "./seo";

/**
 * Articles whose date has arrived, newest first.
 * An article with a future `date` is scheduled: it stays out of every list, the sitemap and its own URL until then.
 * Pages that use this set `revalidate = 3600`, so a scheduled article appears within an hour of its date without a deploy.
 */
export function liveArticles(now: Date = new Date()) {
  return articles
    .map((article, index) => ({ article, index, time: Date.parse(toIsoDate(article.date) ?? "") }))
    .filter(({ time }) => Number.isNaN(time) || time <= now.getTime())
    .sort((a, b) => (Number.isNaN(b.time) ? 0 : b.time) - (Number.isNaN(a.time) ? 0 : a.time) || a.index - b.index)
    .map(({ article }) => article);
}

export function getLiveArticle(id: string) {
  return liveArticles().find((article) => article.id === id);
}
