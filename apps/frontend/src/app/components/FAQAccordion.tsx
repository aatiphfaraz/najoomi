"use client";
import React, { useState } from "react";

interface FAQAccordionProps {
  faqs: { question: string; answer: string }[];
  /** Set false when the page supplies its own heading next to the list. */
  showHeading?: boolean;
  /** Index of the item that starts open; null for all closed. */
  defaultOpen?: number | null;
}

export default function FAQAccordion({ faqs, showHeading = true, defaultOpen = null }: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);

  return (
    <div className={`faq-group ${showHeading ? "mt-10" : ""}`}>
      {showHeading && (
        <>
          <div className="eyebrow mb-3">Good to know</div>
          <h2 className="h-section mb-5">Frequently Asked Questions</h2>
        </>
      )}
      <div className="border-b border-line-strong">
        {faqs.map((faq, idx) => {
          const open = openIdx === idx;
          return (
            <div key={faq.question} className="border-t border-line-strong">
              <button
                type="button"
                className="group flex w-full cursor-pointer items-center justify-between gap-5 py-3.5 text-left font-display text-[1.2rem] font-semibold leading-snug text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:py-4 sm:text-[1.35rem]"
                aria-expanded={open}
                onClick={() => setOpenIdx(open ? null : idx)}
              >
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-sans text-lg font-normal leading-none transition-colors ${
                    open ? "border-primary bg-primary text-white" : "border-gold-light text-primary group-hover:border-primary"
                  }`}
                >
                  {open ? "–" : "+"}
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                aria-hidden={!open}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pr-4 text-[0.95rem] leading-[1.7] text-mute sm:pr-16">{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
