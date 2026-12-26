import nodemailer, { Transporter } from "nodemailer";

/**
 * Gmail SMTP shared by every email the site sends. Config comes from env:
 *   SMTP_USER - Gmail account used to send (e.g. najoomi.in@gmail.com)
 *   SMTP_PASS - Gmail *App Password* (16 letters); the normal account password won't work
 */

let transporter: Transporter | null = null;

/**
 * Env values pasted into a dashboard often carry the quotes from a .env file,
 * or a trailing space or newline, and Gmail then rejects the login.
 */
function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']+|["']+$/g, "").trim();
}

export function smtpUser(): string {
  return cleanEnv(process.env.SMTP_USER);
}

/** Gmail app passwords are 16 letters; the spaces Google shows them with are optional. */
function smtpPass(): string {
  return cleanEnv(process.env.SMTP_PASS).replace(/\s+/g, "");
}

/** The shared transporter, or null when SMTP_USER/SMTP_PASS are not set. */
export function getSmtpTransporter(): Transporter | null {
  if (transporter) return transporter;
  const user = smtpUser();
  const pass = smtpPass();
  if (!user || !pass) {
    console.warn("[SMTP] SMTP_USER/SMTP_PASS not set; skipping email");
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

/**
 * Logs why a send failed. On a rejected login it adds the shape of the
 * credentials (lengths, never the values) to tell a bad paste from a wrong password.
 */
export function logSmtpError(tag: string, context: string, err: unknown): void {
  console.error(`[${tag}] Failed to send email:`, context, err);
  if ((err as { code?: string })?.code === "EAUTH") {
    const pass = smtpPass();
    console.error(`[${tag}] SMTP login rejected. Credential shape:`, {
      userLength: smtpUser().length,
      userLooksLikeEmail: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(smtpUser()),
      passLength: pass.length,
      passIsSixteenLetters: /^[a-z]{16}$/i.test(pass),
    });
  }
}
