"use client";
import React, { useEffect } from "react";
import BookingStatusPoller from "./BookingStatusPoller";
import { useParams, useSearchParams } from "next/navigation";
import { trackMetaDual } from "@/app/lib/meta-pixel";
import PageHero from "@/app/components/ui/PageHero";
import Link from "next/link";

export default function PaymentSuccessPage() {
  // Try to get the order_id (which is booking_id or order_id) from params or query
  // If your route is /booking/success/[booking_id], use useParams
  const params = useParams();
  const searchParams = useSearchParams();
  const orderId = params?.booking_id as string;

  // Track purchase event when page loads
  useEffect(() => {
    if (orderId) {
      const email = searchParams?.get("email") || "";
      const phone = searchParams?.get("phone") || "";
      const name = searchParams?.get("name") || "";
      const value = searchParams?.get("value") || "0";

      // Track Purchase event
      trackMetaDual(
        "Purchase",
        {
          email,
          phone,
          firstName: name.split(" ")[0],
          lastName: name.split(" ").slice(1).join(" "),
          externalId: orderId,
          source_url: window.location.href,
        },
        {
          content_name: "Booking",
          content_ids: [orderId],
          value: parseFloat(value),
          currency: "INR",
        }
      );
    }
  }, [orderId, searchParams]);
  return (
    <main>
      {/* Payment Successful Heading at the top */}
      <PageHero align="center" title="Payment Successful" />
      <section className="container-x py-12 md:py-20">
        <div className="card mx-auto max-w-xl px-6 py-10 text-center sm:px-10 sm:py-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-light text-gold">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M7 14.5l4.5 4.5L21 9.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h2 className="mt-6 text-[1.9rem] font-semibold leading-tight text-primary">
            Thank you for your payment!
          </h2>
          {/* Poll for scheduling link */}
          {orderId && <BookingStatusPoller orderId={orderId} />}
          <p className="mt-3 text-[1.02rem] leading-relaxed text-mute">
            Your booking is{" "}
            <span className="font-semibold text-primary">confirmed</span> &amp; you
            will receive a confirmation email shortly.
          </p>
          {orderId && (
            <dl className="mt-8 border-y border-line text-left text-[0.95rem]">
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="flex-none text-mute">Booking reference</dt>
                <dd className="min-w-0 break-all text-right font-semibold text-ink">{orderId}</dd>
              </div>
            </dl>
          )}
          <p className="mt-8 font-display text-[1.35rem] italic leading-snug text-gold-deep">
            May the stars guide your journey!
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/" className="btn btn-outline">Back to home</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
