import React from "react";

/**
 * wa.me needs digits only, with a country code and no leading zeros.
 * A bare ten-digit number, or one written with a leading 0, is treated as Indian.
 * Returns null when the value does not look like a phone number.
 */
export function whatsappLink(phone: string | undefined | null, message?: string): string | null {
  let digits = String(phone ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 15) return null;
  // The message is only pre-filled in the chat box; nothing is sent until the admin presses send.
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

const GREETING = "Assalamu alaikum";
// Roman Urdu / Hinglish, the way the team writes to customers on WhatsApp.
const SENDER = "Najoomi ki team se baat ho rahi hai";

/** Opening message for replying to a question sent through the chat popover: the greeting, then their question quoted back. */
export function queryMessage(question: string | undefined | null) {
  const text = String(question ?? "").replace(/\s+/g, " ").trim();
  if (!text) return `${GREETING}, ${SENDER}. Aapke message ka shukriya.\n\n`;
  const quoted = text.length > 300 ? `${text.slice(0, 297)}...` : text;
  return `${GREETING}, ${SENDER}. Aapne humse yeh sawaal poocha tha:\n"${quoted}"\n\n`;
}

/** Opening message for contacting someone about their booking. */
export function bookingMessage(booking: { name?: string | null; date?: string | null; slot?: string | null }) {
  const name = String(booking.name ?? "").trim();
  const when = [booking.date, booking.slot].map((part) => String(part ?? "").trim()).filter(Boolean).join(", ");
  return `${GREETING}${name ? ` ${name}` : ""}, ${SENDER}. Aapki booking${when ? ` (${when})` : ""} ke silsile mein rabta kar rahe hain.\n\n`;
}

/**
 * A phone number that opens a WhatsApp chat with that number in a new tab, with `message` already typed in the chat box.
 * Falls back to plain text when the value is not a usable number.
 */
export default function PhoneLink({ phone, message }: { phone: string | undefined | null; message?: string }) {
  const href = whatsappLink(phone, message);
  if (!phone) return null;
  if (!href) return <span>{phone}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="Open a WhatsApp chat with this number, with a greeting already typed"
      className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-primary underline decoration-gold underline-offset-2 hover:text-gold-deep"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#1f9d55]">
        <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
      {phone}
    </a>
  );
}
