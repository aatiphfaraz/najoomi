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
      className="card flex w-full items-center gap-4 p-4"
      aria-disabled={isComingSoon}
    >
      <span className="h-[72px] w-[72px] shrink-0 rounded-full border border-gold-light p-[3px]">
        <Image src={image} width={144} height={144} alt={name} className="h-full w-full rounded-full object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate font-display text-[1.35rem] font-semibold leading-tight text-primary">{name}</span>
          <Stars rating={rating} className="h-3 w-3" />
        </span>
        <span className="block truncate text-[13px] font-semibold text-gold-deep">
          {title}
          {experience ? ` · ${experience}+ years` : ""}
        </span>
        <span className="mt-1.5 flex flex-wrap gap-1">
          {(specialties || []).slice(0, 2).map((s) => (
            <span key={s} className="chip !px-2 !py-1 !text-[11px]">
              {s}
            </span>
          ))}
          {specialties && specialties.length > 2 && <span className="chip !px-2 !py-1 !text-[11px]">+{specialties.length - 2}</span>}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-2">
        <PriceTag price={price} discountPrice={discountPrice} />
        {!isComingSoon && <span className="btn btn-blue btn-sm !min-h-[34px] !px-4">Book</span>}
      </span>
    </Link>
  );
};

export default PractitionerCardMini;
