import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PractitionerCardProps {
  _id: string;
  image: string;
  name: string;
  title: string;
  experience: string;
  specialties: string[];
  rating: number;
  price?: string;
  discountPrice?: string;
  starPractitioner?: boolean;
}

export function Stars({ rating, className = "h-3.5 w-3.5" }: { rating: number; className?: string }) {
  const count = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  if (!count) return null;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Rated ${count} out of 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={`${className} text-gold-light`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.382 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.382-2.454a1 1 0 00-1.175 0l-3.382 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ))}
    </span>
  );
}

export function PriceTag({ price, discountPrice }: { price?: string; discountPrice?: string }) {
  if (!price && !discountPrice) return null;
  return (
    <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
      <span className="font-display text-[1.3rem] font-semibold leading-none text-primary">₹{discountPrice || price}</span>
      {discountPrice && price && <span className="text-xs text-mute line-through">₹{price}</span>}
    </span>
  );
}

/** Portrait card for a Najoomi or therapist: photo in a gold ring, name, role, specialties, price and booking link. */
const PractitionerCard: React.FC<PractitionerCardProps> = ({
  _id,
  image = "/najoomi-logo.png",
  name,
  title,
  experience,
  specialties,
  rating,
  price,
  discountPrice,
  starPractitioner,
}) => {
  const isComingSoon = _id === "coming-soon";
  const body = (
    <>
      {starPractitioner && (
        <span className="absolute left-3.5 top-3.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
          <span aria-hidden="true" className="text-gold-bright">✦</span> Featured
        </span>
      )}
      <span className="mx-auto block h-[92px] w-[92px] rounded-full border border-gold-light p-1">
        <Image src={image} width={228} height={228} alt={name} className="h-full w-full rounded-full object-cover" />
      </span>
      <span className="mt-3 block font-display text-[1.45rem] font-semibold leading-tight text-primary">{name}</span>
      <span className="mt-0.5 block text-[13px] font-semibold text-gold-deep">
        {title}
        {experience ? ` · ${experience}+ years` : ""}
      </span>
      <span className="mt-1.5 flex justify-center">
        <Stars rating={rating} />
      </span>
      <span className="mb-4 mt-3 flex min-h-[56px] flex-wrap content-start justify-center gap-1.5">
        {(specialties || []).slice(0, 3).map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </span>
      <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5">
        <PriceTag price={price} discountPrice={discountPrice} />
        <span className="ml-auto whitespace-nowrap text-[13px] font-bold text-primary transition-colors group-hover:text-gold-deep">
          {isComingSoon ? "Coming soon" : "Book a session →"}
        </span>
      </span>
    </>
  );
  const className = "card card-hover group relative flex h-full flex-col px-5 pb-5 pt-8 text-center";
  if (isComingSoon) return <div className={className}>{body}</div>;
  return (
    <Link href={`/booking/${_id}`} className={className}>
      {body}
    </Link>
  );
};

export default PractitionerCard;
