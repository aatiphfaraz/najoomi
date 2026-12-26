import { Article } from "@/types/articleType";
import { moreArticles } from "./moreArticles";
import { articlesBatchA } from "./articlesBatchA";
import { articlesBatchB } from "./articlesBatchB";
import { articlesBatchC } from "./articlesBatchC";
import { articlesBatchD } from "./articlesBatchD";
import { articlesBatchE } from "./articlesBatchE";
import { articlesBatchF } from "./articlesBatchF";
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

/**
 * Batches C to F were written from the questions visitors send in (work and rizq, marriage, jadu and mental health,
 * Quran Khani, dreams, baby names). Listed in the order they should appear, most-asked topic first.
 */
const fromVisitorQuestions: Article[] = [
  articlesBatchC[0], // kaam mein rukawat
  articlesBatchD[0], // parents refusing a marriage
  articlesBatchE[0], // jadu, jinn or illness
  articlesBatchE[1], // religious OCD and waswasa
  articlesBatchD[1], // husband and wife problems
  articlesBatchC[2], // how online counseling works
  articlesBatchF[0], // Quran Khani for a new house
  articlesBatchC[1], // what Ilm-e-Ramal can and cannot answer
  articlesBatchE[2], // quitting pornography
  articlesBatchD[2], // baby girl names
  articlesBatchF[1], // dream meanings
];

// Lists sort by date, newest first, and hide future-dated (scheduled) articles. Articles sharing a date keep the order below.
export const articles: Article[] = [...fromVisitorQuestions, ...articlesBatchA, ...articlesBatchB, ...moreArticles, ...revisedArticles];
