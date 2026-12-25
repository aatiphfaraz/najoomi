import nodemailer, { Transporter } from "nodemailer";

/**
 * Internal notifications to the Najoomi founders (chat queries, booking
 * success/failure). Config comes from env:
 *   SMTP_USER       - Gmail account used to send (e.g. najoomi.in@gmail.com)
 *   SMTP_PASS       - Gmail *App Password* (normal account password won't work)
 *   FOUNDER_EMAILS  - comma-separated recipients
 *
 * These helpers never throw — a failed notification must not break the
 * user-facing request that triggered it.
 */

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (transporter) return transporter;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.warn("[FounderNotify] SMTP_USER/SMTP_PASS not set; skipping email");
    return null;
  }
  transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  return transporter;
}

function getRecipients(): string[] {
  return (process.env.FOUNDER_EMAILS || "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nowIST(): string {
  return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST";
}

function renderTable(title: string, color: string, rows: [string, unknown][]): string {
  const body = rows
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:6px 12px;font-weight:600;color:#555;vertical-align:top;white-space:nowrap;">${escapeHtml(k)}</td>
          <td style="padding:6px 12px;color:#111;white-space:pre-wrap;">${escapeHtml(v)}</td>
        </tr>`
    )
    .join("");
  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;">
      <h2 style="color:${color};margin:0 0 12px;">${escapeHtml(title)}</h2>
      <table style="border-collapse:collapse;background:#fafafa;border:1px solid #eee;border-radius:8px;">${body}</table>
      <p style="color:#888;font-size:12px;margin-top:12px;">Sent automatically by najoomi.in at ${escapeHtml(nowIST())}</p>
    </div>`;
}

async function sendToFounders(subject: string, html: string, text: string): Promise<void> {
  try {
    const t = getTransporter();
    const to = getRecipients();
    if (!t) return;
    if (to.length === 0) {
      console.warn("[FounderNotify] FOUNDER_EMAILS not set; skipping email");
      return;
    }
    await t.sendMail({
      from: `Najoomi Alerts <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      text,
    });
  } catch (err) {
    console.error("[FounderNotify] Failed to send email:", subject, err);
  }
}

function toText(rows: [string, unknown][]): string {
  return rows
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

export async function notifyNewQuery(q: {
  phone: string;
  query: string;
  pageUrl?: string;
  timestamp?: string;
}): Promise<void> {
  const rows: [string, unknown][] = [
    ["Phone", q.phone],
    ["Query", q.query],
    ["Page", q.pageUrl],
    ["Submitted at", q.timestamp],
  ];
  await sendToFounders(
    `💬 New chat query from ${q.phone}`,
    renderTable("New chat query", "#15577a", rows),
    toText(rows)
  );
}

type BookingLike = {
  booking_id?: string;
  name?: string;
  email?: string;
  phone?: string;
  amount?: number | string;
  practitioner_id?: string;
  practitioner_email?: string;
  date?: string;
  slot?: string;
  meet_link?: string;
};

function bookingRows(b: BookingLike): [string, unknown][] {
  return [
    ["Name", b.name],
    ["Email", b.email],
    ["Phone", b.phone],
    ["Amount", b.amount !== undefined ? `₹${b.amount}` : undefined],
    ["Date", b.date],
    ["Slot", b.slot],
    ["Practitioner", b.practitioner_id],
    ["Practitioner email", b.practitioner_email],
    ["Booking ID", b.booking_id],
  ];
}

export async function notifyBookingSuccess(b: BookingLike): Promise<void> {
  const rows = [...bookingRows(b), ["Meet link", b.meet_link] as [string, unknown]];
  await sendToFounders(
    `✅ New booking: ${b.name ?? "Unknown"} — ${b.date ?? ""} ${b.slot ?? ""}`.trim(),
    renderTable("Booking confirmed (payment successful)", "#15803d", rows),
    toText(rows)
  );
}

export async function notifyBookingFailure(
  b: BookingLike,
  stage: string,
  reason?: string
): Promise<void> {
  const rows: [string, unknown][] = [
    ["Failure stage", stage],
    ["Reason", reason],
    ...bookingRows(b),
  ];
  await sendToFounders(
    `❌ Booking failed: ${b.name ?? "Unknown"} (${b.phone ?? "no phone"}) — ${stage}`,
    renderTable("Booking attempt failed", "#b91c1c", rows),
    toText(rows)
  );
}
