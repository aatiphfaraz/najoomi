import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PriceTag, Stars } from "./PractitionerCard";

interface PractitionerCardMiniProps {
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

/** Compact horizontal practitioner card for small screens. */
const PractitionerCardMini: React.FC<PractitionerCardMiniProps> = ({
  _id,
  image = "/najoomi-logo.png",
  name,
  title,
  experience,
  specialties,
  rating,
  price,
  discountPrice,
}) => {
  const isComingSoon = _id === "coming-soon";
  return (
    <Link
      href={isComingSoon ? "#" : `/booking/${_id}`}
      className="card block w-full p-4"
      aria-disabled={isComingSoon}
    >
      <span className="flex items-center gap-3.5">
        <span className="h-16 w-16 shrink-0 rounded-full border border-gold-light p-[3px]">
          <Image src={image} width={128} height={128} alt={name} className="h-full w-full rounded-full object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[1.45rem] font-semibold leading-tight text-primary">{name}</span>
          <span className="mt-0.5 block text-[13px] font-semibold text-gold-deep">
            {title}
            {experience ? ` · ${experience}+ years` : ""}
          </span>
          <span className="mt-1 block">
            <Stars rating={rating} className="h-3 w-3" />
          </span>
        </span>
      </span>
      <span className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3.5">
        {/* One line only, so every card in a list has the same shape. */}
        <span className="flex min-w-0 items-center gap-1">
          {(specialties || []).slice(0, 1).map((s) => (
            <span key={s} className="chip min-w-0 !px-2 !py-1 !text-[11px]">
              <span className="truncate">{s}</span>
            </span>
          ))}
          {specialties && specialties.length > 1 && (
            <span className="chip shrink-0 !px-2 !py-1 !text-[11px]">+{specialties.length - 1}</span>
          )}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <PriceTag price={price} discountPrice={discountPrice} />
          {!isComingSoon && <span className="btn btn-blue btn-sm !min-h-[36px] !px-4">Book</span>}
        </span>
      </span>
    </Link>
  );
};

export default PractitionerCardMini;
