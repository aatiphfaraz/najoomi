import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * Password gate for the admin area and its APIs.
 *
 * The password comes from the ADMIN_PASSWORD environment variable and is never written in the code:
 * this repository is public. If the variable is not set, admin access is switched off entirely.
 *
 * A successful login sets an http-only cookie holding an expiry time and a signature of it.
 * The signing key is derived from the password, so changing the password signs everyone out.
 */

export const ADMIN_COOKIE = "najoomi_admin";
const SESSION_HOURS = 12;

const sha256 = (value: string) => createHash("sha256").update(value).digest();

function signingKey(): Buffer | null {
  const password = process.env.ADMIN_PASSWORD;
  return password ? sha256(`najoomi-admin-session:${password}`) : null;
}

function sign(expires: number, key: Buffer) {
  return createHmac("sha256", key).update(`admin:${expires}`).digest("hex");
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

/** Constant-time comparison against the configured password. */
export function isCorrectPassword(input: unknown) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || typeof input !== "string") return false;
  return timingSafeEqual(sha256(input), sha256(password));
}

/** Cookie value for a new session, or null when admin access is not configured. */
export function createSession() {
  const key = signingKey();
  if (!key) return null;
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  return { value: `${expires}.${sign(expires, key)}`, maxAge: SESSION_HOURS * 60 * 60 };
}

export function isValidSession(value: string | undefined) {
  const key = signingKey();
  if (!key || !value) return false;
  const [expiresText, signature] = value.split(".");
  const expires = Number(expiresText);
  if (!expiresText || !signature || !Number.isFinite(expires) || expires < Date.now()) return false;
  const expected = Buffer.from(sign(expires, key), "hex");
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** True when the current request carries a valid admin session. Use in server components and route handlers. */
export async function isAdmin() {
  const store = await cookies();
  return isValidSession(store.get(ADMIN_COOKIE)?.value);
}

/** Standard reply for admin-only APIs called without a valid session. */
export function unauthorized() {
  return Response.json({ error: "Not authorised." }, { status: 401 });
}
