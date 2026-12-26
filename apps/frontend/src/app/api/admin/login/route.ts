import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createSession, isAdminConfigured, isCorrectPassword } from "@/app/lib/admin-auth";

// Best-effort slowdown for guessing. Each server instance keeps its own count, so this is a speed bump, not a guarantee.
const MAX_FAILURES = 5;
const LOCK_MS = 10 * 60 * 1000;
const failures = new Map<string, { count: number; lockedUntil: number }>();

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    console.warn("[admin] ADMIN_PASSWORD is not set; admin login is disabled.");
    return NextResponse.json({ error: "Admin access is not set up on this deployment." }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const record = failures.get(ip);
  if (record && record.lockedUntil > Date.now()) {
    return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }

  let password: unknown;
  try {
    password = (await req.json())?.password;
  } catch {
    password = undefined;
  }

  if (!isCorrectPassword(password)) {
    const count = (record?.count ?? 0) + 1;
    failures.set(ip, { count, lockedUntil: count >= MAX_FAILURES ? Date.now() + LOCK_MS : 0 });
    await sleep(800);
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  failures.delete(ip);
  const session = createSession();
  if (!session) return NextResponse.json({ error: "Admin access is not set up on this deployment." }, { status: 503 });

  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return res;
}
