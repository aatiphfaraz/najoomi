import React from "react";

/**
 * Renders its children only once the given date has arrived.
 * Used for sentences that link to an article scheduled for a later date, so a live page never links to a 404.
 * Pages that show articles rebuild hourly, so the sentence appears on the day without a deploy.
 */
export default function WhenLive({ from, children }: { from: string; children: React.ReactNode }) {
  const time = Date.parse(from);
  if (!Number.isNaN(time) && time > Date.now()) return null;
  return <>{children}</>;
}
