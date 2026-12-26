"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/Button";

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [query, setQuery] = useState("");
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  // Auto-open after 5 seconds on page load (only once per session)
  useEffect(() => {
    // Check if already auto-opened in this session (with safe sessionStorage access)
    let hasAutoOpenedThisSession = false;

    hasAutoOpenedThisSession =
      sessionStorage.getItem("chatBubbleAutoOpened") === "true";

    if (hasAutoOpenedThisSession) {
      setHasAutoOpened(true);
      return;
    }

    const timer = setTimeout(() => {
      if (!hasAutoOpened) {
        setIsOpen(true);
        setHasAutoOpened(true);

        sessionStorage.setItem("chatBubbleAutoOpened", "true");
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [hasAutoOpened]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        phone,
        query,
        timestamp: new Date().toISOString(),
        pageUrl: typeof window !== "undefined" ? window.location.href : "",
      };

      const response = await fetch("/api/queries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit query");
      }

      // Success - close bubble immediately and show toast
      console.log("Support Query Submitted:", payload);

      // Reset form and close bubble immediately
      setPhone("");
      setQuery("");
      setIsOpen(false);

      // Show toast notification
      setShowToast(true);

      // Auto-hide toast after 4 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    } catch (error) {
      console.error("Error submitting query:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = phone.trim() !== "" && query.trim() !== "";

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 md:bottom-6 md:left-auto md:right-6 md:translate-x-0 z-[60] ">
          <div className="bg-paper rounded-2xl border border-line-strong shadow-[0_18px_40px_-22px_rgba(7,40,58,0.45)] p-3 md:p-4 max-w-sm w-[calc(100vw-2rem)] md:w-auto flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-primary flex items-center justify-center">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-gold-bright"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base font-semibold text-primary">
                Query submit ho gaya!
              </p>
              <p className="text-xs md:text-sm text-mute mt-1">
                Hum jald hi WhatsApp pe reply karenge.
              </p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="flex-shrink-0 p-1 hover:bg-sand rounded-full transition-colors mt-0.5 cursor-pointer"
              aria-label="Close notification"
            >
              <svg
                className="w-4 h-4 md:w-5 md:h-5 text-mute"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-14 h-14 md:w-16 md:h-16 bg-primary border border-gold-light rounded-full shadow-[0_14px_30px_-12px_rgba(7,40,58,0.7)] hover:bg-night-800 transition-all duration-300 flex items-center justify-center cursor-pointer hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 z-50"
          aria-label="Support chat kholo"
        >
          <svg
            className="w-7 h-7 md:w-8 md:h-8 text-[#f6efe0]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.6}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-cream bg-gold-bright md:right-1 md:top-1"
          />
        </button>
      )}

      {/* Tap-outside area for mobile. Transparent on purpose: the page must not dim. */}
      {isOpen && (
        <div
          className="fixed inset-0 md:hidden z-40"
          onClick={() => {
            setIsOpen(false);
            setSubmitError(null);
          }}
          aria-hidden="true"
        />
      )}

      {/* Chat Panel: compact bottom sheet on mobile, floating card on desktop */}
      {isOpen && (
        <div className="fixed bottom-0 left-0 right-0 md:bottom-6 md:left-auto md:right-6 md:w-96 bg-paper rounded-t-2xl md:rounded-2xl border-t border-line-strong md:border md:border-line-strong shadow-[0_-14px_34px_-20px_rgba(7,40,58,0.4)] md:shadow-[0_24px_60px_-28px_rgba(7,40,58,0.55)] overflow-hidden flex flex-col animate-slide-up md:animate-fade-in max-h-[52vh] md:max-h-[600px] z-50">
          {/* Header */}
          <div className="night overflow-hidden flex-shrink-0 px-4 py-3 md:px-6 md:py-5 flex items-start justify-between">
            <div className="star-pattern star-pattern-fade" aria-hidden="true" />
            <div className="relative flex-1 pr-2">
              <h3 className="text-[1.35rem] md:text-[1.7rem] font-semibold leading-tight text-white">
                Koi sawaal hai?
              </h3>
              <p className="text-xs md:text-sm text-[#b9cbd6] mt-0.5 md:mt-1.5 leading-snug md:leading-relaxed">
                Apna number aur sawaal chhor dijye, hum WhatsApp pe reply
                karenge.
              </p>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                setSubmitError(null);
              }}
              className="relative ml-2 md:ml-4 p-1.5 text-gold-bright hover:bg-white/10 rounded-full transition-colors flex-shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
              aria-label="Chat band karo"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 flex flex-col px-4 pt-3 pb-4 md:p-6 overflow-y-auto"
          >
            {/* WhatsApp Phone Number Field */}
            <div className="mb-2.5 md:mb-4">
              <label
                htmlFor="phone"
                className="field-label !mb-1 md:!mb-1.5 !text-xs md:!text-[0.85rem]"
              >
                Apka WhatsApp Number
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="field !py-2 md:!py-3"
                required
              />
              <p className="mt-1 text-xs text-mute">
                Hum isi number pe reply karenge
              </p>
            </div>

            {/* User Query Field */}
            <div className="mb-3 md:mb-6">
              <label
                htmlFor="query"
                className="field-label !mb-1 md:!mb-1.5 !text-xs md:!text-[0.85rem]"
              >
                Apka Sawaal
              </label>
              <textarea
                id="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Yahan apna sawaal likhein…"
                rows={3}
                className="field block !py-2 md:!py-3 h-[4.25rem] md:h-auto resize-none"
                required
              />
            </div>

            {/* Error Message */}
            {submitError && (
              <div className="mb-3 p-2.5 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-xs md:text-sm text-red-700">{submitError}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              disabled={!isFormValid || isSubmitting}
              className="w-full flex-shrink-0"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
