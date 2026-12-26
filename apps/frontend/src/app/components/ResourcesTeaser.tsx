import ArticleCard from "./ArticleCard";
import SectionHeading from "./ui/SectionHeading";
import { articles } from "../constants/articles";

/** Home page teaser for the three most recent articles. */
export default function ResourcesTeaser() {
  return (
    <section className="container-x section-y">
      <SectionHeading eyebrow="Resources" title="Padhiye, samajhiye" action={{ href: "/resources", label: "All articles" }} />
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[26px]">
        {articles.slice(0, 3).map((a) => (
          <ArticleCard key={a.id} id={a.id} title={a.title} image={a.image} category={a.category} />
        ))}
      </div>
    </section>
  );
}
