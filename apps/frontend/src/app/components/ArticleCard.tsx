import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  id: string;
  title: string;
  image: string;
  category?: string;
  description?: string;
}

/** Article teaser: illustrated cover, first category as a label, serif title. */
export default function ArticleCard({ id, title, image, category, description }: ArticleCardProps) {
  const tag = (category || "").split(",")[0].trim();
  return (
    <Link href={`/resources/${id}`} className="group flex h-full flex-col">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-[#09435d]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </span>
      {tag && <span className="eyebrow mt-5 !tracking-[0.22em]">{tag}</span>}
      <span className="mt-2 block font-display text-[1.6rem] font-semibold leading-[1.2] text-primary transition-colors group-hover:text-gold-deep">
        {title}
      </span>
      {description && <span className="mt-2 line-clamp-2 text-[0.94rem] leading-relaxed text-mute">{description}</span>}
      <span className="mt-auto pt-4 text-sm font-bold text-primary">Read article →</span>
    </Link>
  );
}
