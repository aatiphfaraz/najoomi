import { Article } from "@/types/articleType";
import { moreArticles } from "./moreArticles";
import { articlesBatchA } from "./articlesBatchA";
import { articlesBatchB } from "./articlesBatchB";
import { articlesRefinedA } from "./articlesRefinedA";
import { articlesRefinedB } from "./articlesRefinedB";

/** Date the five oldest articles were rewritten to the current standard (same URLs, same publish dates). */
const REVISED_ON = "2026-12-26";

/** Covers replaced during the rewrite, keyed by article id. */
const COVER_OVERRIDES: Record<string, string> = {
  "why-do-i-feel-uneasy-even-when-everything-looks-fine": "/resources/why-do-i-feel-uneasy.jpg",
};

const revisedArticles: Article[] = [...articlesRefinedA, ...articlesRefinedB].map((article) => ({
  ...article,
  updated: REVISED_ON,
  image: COVER_OVERRIDES[article.id] ?? article.image,
}));

// Order here does not matter for display: lists sort by date and hide future-dated (scheduled) articles.
export const articles: Article[] = [...articlesBatchA, ...articlesBatchB, ...moreArticles, ...revisedArticles];
