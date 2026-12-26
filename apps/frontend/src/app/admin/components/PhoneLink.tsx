import React from "react";

/**
 * wa.me needs digits only, with a country code and no leading zeros.
 * A bare ten-digit number, or one written with a leading 0, is treated as Indian.
 * Returns null when the value does not look like a phone number.
 */
export function whatsappLink(phone: string | undefined | null): string | null {
  let digits = String(phone ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 15) return null;
  return `https://wa.me/${digits}`;
}

/** A phone number that opens a WhatsApp chat with that number in a new tab. Falls back to plain text when it cannot. */
export default function PhoneLink({ phone }: { phone: string | undefined | null }) {
  const href = whatsappLink(phone);
  if (!phone) return null;
  if (!href) return <span>{phone}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="Open a WhatsApp chat with this number"
      className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-primary underline decoration-gold underline-offset-2 hover:text-gold-deep"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#1f9d55]">
        <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
      {phone}
    </a>
  );
}
