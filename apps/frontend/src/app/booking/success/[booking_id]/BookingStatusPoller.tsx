"use client";
import React, { useEffect, useState } from "react";

interface BookingStatusPollerProps {
  orderId: string;
}

const BookingStatusPoller: React.FC<BookingStatusPollerProps> = ({ orderId }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function pollStatus() {
      try {
        const res = await fetch(`/api/booking-status?order_id=${orderId}`);
        const data = await res.json();
        if (res.ok && data.status === "scheduled") {
          setLoading(false);
          return; // Stop polling
        } else {
          setError(data.error || 'Unknown error');
          setLoading(false);
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Network error');
        }
        setLoading(false);
      }
      if (!cancelled) {
        setTimeout(pollStatus, 3000);
      }
    }
    pollStatus();
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="my-6 flex flex-col items-center justify-center gap-3" role="status">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-line-strong border-t-gold" aria-hidden="true"></span>
        <span className="text-sm font-semibold text-gold-deep">Awaiting your payment confirmation...</span>
      </div>
    );
  }
  if (error) {
    return <div className="mx-auto my-6 max-w-sm rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="status">{error}</div>;
  }

  return null;
};

export default BookingStatusPoller;
