import React from "react";
import Image from "next/image";
import Link from "next/link";
import FAQAccordion from "./FAQAccordion";
import PageHero from "./ui/PageHero";

export interface ArticleProps {
  title: string;
  description: string;

  image: string;
  contentBody: React.ReactNode;
  backHref?: string;
  /** Human-readable publish date, shown under the title when provided. */
  date?: string;
  /** ISO 8601 publish date for the <time> element. */
  isoDate?: string;
  /** Human-readable date of the last revision, shown after the publish date when provided. */
  updatedDate?: string;
  /** ISO 8601 date of the last revision. */
  isoUpdated?: string;
  /** Small label above the title (e.g. the category). */
  eyebrow?: string;
  /** Booking button shown in the header and again after the body. */
  cta?: { href: string; label: string };
  /** Extra sections (e.g. related links) rendered after the FAQ. */
  children?: React.ReactNode;
  faqs: {
    question: string;
    answer: string;
  }[];
}

/** Shared long-form layout for service pages and articles. */
const Article: React.FC<ArticleProps> = ({
  title,
  description,
  image,
  contentBody,
  backHref = "/resources",
  date,
  isoDate,
  updatedDate,
  isoUpdated,
  eyebrow,
  cta,
  children,
  faqs,
}) => {
  const sectionName = backHref === "/services" ? "Services" : "Resources";
  return (
    <div>
      <PageHero
        eyebrow={eyebrow}
        crumbs={[
          { name: "Home", path: "/" },
          { name: sectionName, path: backHref },
        ]}
        title={
          <span className="block text-[2rem] leading-[1.1] sm:text-[2.6rem] md:text-[3.25rem] md:leading-[1.06]">
            {title}
          </span>
        }
        lead={description}
      >
        {(date || cta) && (
          <div className="flex flex-col gap-5">
            {date && (
              <p className="text-[13px] text-[#9fb6c3]">
                Published <time dateTime={isoDate}>{date}</time>
                {updatedDate && (
                  <>
                    {" "}· Updated <time dateTime={isoUpdated}>{updatedDate}</time>
                  </>
                )}{" "}
                · By the Najoomi editorial team
              </p>
            )}
            {cta && (
              <Link href={cta.href} className="btn btn-gold self-start">
                {cta.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        )}
      </PageHero>

      <div className="container-x">
        <article className="mx-auto max-w-[720px] pt-6 md:pt-9">
          <div className="relative aspect-[5/2] overflow-hidden rounded-[1.1rem] border border-line bg-[#09435d] md:aspect-[3/1] md:rounded-[1.25rem]">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="prose-najoomi mt-6 break-words md:mt-8 [&>:first-child]:!mt-0 [&>:first-child>:first-child]:!mt-0">
            {contentBody}
          </div>
          {cta && (
            <div className="mt-8 border-t border-line-strong pt-6">
              <Link href={cta.href} className="btn btn-blue w-full sm:w-auto">
                {cta.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </article>

        {faqs && faqs.length > 0 && (
          <div className="mx-auto max-w-[720px]">
            <FAQAccordion faqs={faqs} />
          </div>
        )}

        {children}
      </div>
    </div>
  );
};

export default Article;
