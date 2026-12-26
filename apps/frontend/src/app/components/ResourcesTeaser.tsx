import ArticleCard from "./ArticleCard";
import SectionHeading from "./ui/SectionHeading";
import { liveArticles } from "../lib/publishing";

/** Home page teaser for the three most recent articles (a swipe row on phones). */
export default function ResourcesTeaser() {
  return (
    <section className="container-x section-y">
      <SectionHeading title="Resources & Knowledge" action={{ href: "/resources", label: "All articles" }} />
      <div className="hscroll [--hscroll-w:76%] md:grid md:auto-rows-fr md:grid-cols-3 md:gap-6">
        {liveArticles().slice(0, 3).map((a) => (
          <ArticleCard key={a.id} id={a.id} title={a.title} image={a.image} category={a.category} />
        ))}
      </div>
    </section>
  );
}
