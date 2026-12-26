/** Flat fee added to every session, in rupees. Shown in the payment summary and charged by the payment API. */
export const PLATFORM_FEE = 10;

/**
 * What a session with this practitioner costs before the platform fee: the discounted price when there is one,
 * otherwise the listed price. Returns NaN when neither is a usable number.
 */
export function sessionPrice(practitioner: { price?: unknown; discountPrice?: unknown }): number {
  const raw = practitioner.discountPrice || practitioner.price;
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : NaN;
}

/** Total charged for a session: the session price plus the platform fee. */
export function sessionTotal(practitioner: { price?: unknown; discountPrice?: unknown }): number {
  return sessionPrice(practitioner) + PLATFORM_FEE;
}
