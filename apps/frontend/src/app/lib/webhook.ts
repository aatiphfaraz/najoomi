import { COLLECTION_NAME } from '@/app/constants/schema';
import { getBookingById } from '@/app/lib/booking';
import { getCalendlySchedulingLink } from '@/app/lib/calendly';
import { getMongoDb } from '@/app/lib/mongo';
import { createMeetEvent } from './google-calendar';
import { parseDateTimeWithMoment } from './datetime-util';
import { notifyBookingFailure, notifyBookingSuccess } from './founder-notify';
import { sendMetaConversionEvent } from './meta-pixel';

export function extractBookingId(body: any): string | null {
  return body?.data?.customer_details?.customer_id || null;
}

/**
 * Cashfree sends PAYMENT_SUCCESS_WEBHOOK, PAYMENT_FAILED_WEBHOOK and
 * PAYMENT_USER_DROPPED_WEBHOOK to the same notify_url. Returns the failure
 * status, or null if this is a success (or an unrecognised payload, which
 * keeps the previous behaviour of treating it as success).
 */
function getPaymentFailure(body: any): { status: string; reason?: string; paymentId?: string } | null {
  const type: string = body?.type || '';
  const payment = body?.data?.payment;
  const status: string | undefined = payment?.payment_status;
  const failed = /FAILED|USER_DROPPED/.test(type) || (status !== undefined && status !== 'SUCCESS');
  if (!failed) return null;
  return {
    status: status || type,
    reason: body?.data?.error_details?.error_description || payment?.payment_message || undefined,
    paymentId: payment?.cf_payment_id ? String(payment.cf_payment_id) : undefined,
  };
}

export async function ensureCalendlyLink(booking: any): Promise<string | null> {
  if (booking.calendly_link) return booking.calendly_link;
  const practitioner_id = booking.practitioner_id;
  if (!practitioner_id) throw new Error("Missing practitioner_id in booking");
  const CALENDLY_TOKEN = process.env.CALENDLY_TOKEN;
  if (!CALENDLY_TOKEN) throw new Error("Missing CALENDLY_TOKEN");
  let calendly_link = "";
  try {
    calendly_link = await getCalendlySchedulingLink(
      practitioner_id,
      CALENDLY_TOKEN
    );
    if (booking.email) {
      // try {
      //   await sendNajoomiSchedulingEmail(booking.email, calendly_link);
      // } catch (e) {
      //   console.warn('Failed to send email with Calendly link:', e);
      // }
    }
  } catch (e) {
    console.warn("Failed to fetch Calendly link", e);
    return null;
  }
  if (!calendly_link) return null;
  const db = await getMongoDb();
  const bookings = db.collection(COLLECTION_NAME);
  await bookings.updateOne(
    { booking_id: booking.booking_id },
    {
      $set: { calendly_link, status: "scheduled", updatedAt: new Date() },
    }
  );
  return calendly_link;
}

export async function handleWebhook(body: any) {
  // Extract booking_id
  const booking_id = extractBookingId(body);
  if (!booking_id) {
    return {
      status: "error",
      message: "Missing booking_id in webhook",
      statusCode: 400,
    };
  }
  // Lookup booking
  const booking = await getBookingById(booking_id);
  if (!booking) {
    return { status: "error", message: "Booking not found", statusCode: 404 };
  }

  const failure = getPaymentFailure(body);
  if (failure) {
    const db = await getMongoDb();
    const bookings = db.collection(COLLECTION_NAME);
    // Record the failed attempt; $addToSet dedupes Cashfree webhook retries so
    // we only email once per failed payment attempt.
    const attemptKey = failure.paymentId || `${failure.status}-${body?.event_time || ''}`;
    const result = await bookings.updateOne(
      { booking_id: booking.booking_id },
      {
        $addToSet: { failed_payment_attempts: attemptKey },
        $set: {
          // Don't downgrade a booking that already went through
          ...(booking.status === 'scheduled' ? {} : { status: 'payment_failed' }),
          last_payment_error: failure.reason || failure.status,
          updatedAt: new Date(),
        },
      }
    );
    if (result.modifiedCount > 0) {
      await notifyBookingFailure(booking, `Payment ${failure.status}`, failure.reason);
    }
    return { status: 'ok', message: 'Failed payment recorded', statusCode: 200 };
  }

  // booking.slot: "02:00 PM - 02:30 PM"
  // booking.date: "24/05/2025"
  const [slotStart, slotEnd] = booking.slot
    .split("-")
    .map((s: string) => s.trim());
  const date = booking.date; // e.g. '24/05/2025'

  const start = parseDateTimeWithMoment(date, slotStart);
  const end = parseDateTimeWithMoment(date, slotEnd);

  if (!booking.meet_link) {
    const scheduleMeet = await createMeetEvent(
      start,
      end,
      booking.practitioner_email,
      booking.email
    );
    if (!scheduleMeet) {
      await notifyBookingFailure(
        booking,
        'PAID, but Google Meet scheduling failed — needs manual follow-up',
        'createMeetEvent returned no link'
      );
      return { status: 'error', message: 'Failed to get scheduling link', statusCode: 500 };
    }
    const db = await getMongoDb();
    const bookings = db.collection(COLLECTION_NAME);
    await bookings.updateOne({ booking_id: booking.booking_id }, {
      $set: { meet_link: scheduleMeet, status: 'scheduled', updatedAt: new Date() },
    });
    // Only on first successful processing (meet_link didn't exist yet), so
    // Cashfree retries don't spam us.
    await notifyBookingSuccess({ ...booking, meet_link: scheduleMeet });
  }

  // Track Purchase event via Conversions API when payment is successful
  // This is called from webhook, so we track server-side only
  if (booking.email && booking.amount) {
    try {
      await sendMetaConversionEvent(
        "Purchase",
        {
          email: booking.email,
          phone: booking.phone,
          firstName: booking.name?.split(" ")[0],
          lastName: booking.name?.split(" ").slice(1).join(" "),
          externalId: booking.booking_id,
        },
        {
          content_name: "Booking",
          content_ids: [booking.booking_id],
          value: parseFloat(booking.amount.toString()) || 0,
          currency: "INR",
        },
        `${booking.booking_id}-${Date.now()}`
      );
    } catch (error) {
      // Log error but don't fail the webhook
      console.error(
        "[Meta Conversions] Failed to track Purchase event:",
        error
      );
    }
  }

  return {
    status: "ok",
    message: "Webhook received successfully",
    statusCode: 200,
  };
}
