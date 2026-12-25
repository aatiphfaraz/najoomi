/**
 * Meta Pixel utility functions for tracking events
 */

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

// Meta Pixel ID - should be set as environment variable
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "473204305855898";

/**
 * Track a standard Meta Pixel event
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, any>
) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName, params);
  }
}

/**
 * Track a custom Meta Pixel event
 */
export function trackMetaCustomEvent(
  eventName: string,
  params?: Record<string, any>
) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("trackCustom", eventName, params);
  }
}

/**
 * Send event to Meta Conversions API (server-side).
 * The access token never leaves the server: /api/meta-conversions reads it
 * from the META_ACCESS_TOKEN environment variable.
 */
export async function sendMetaConversionEvent(
  eventName: string,
  userData?: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    externalId?: string;
    source_url?: string;
  },
  customData?: Record<string, any>,
  eventId?: string
) {
  try {
    // Relative URLs only work in the browser; the payment webhook calls this
    // on the server, where fetch needs an absolute URL.
    const baseUrl =
      typeof window === "undefined"
        ? process.env.NEXT_PUBLIC_BASE_URL || "https://www.najoomi.in"
        : "";
    const response = await fetch(`${baseUrl}/api/meta-conversions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventName,
        eventId:
          eventId || `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        userData,
        customData,
      }),
    });

    if (!response.ok) {
      console.error(
        "[Meta Conversions] Failed to send event:",
        await response.text()
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Meta Conversions] Error:", error);
    return false;
  }
}

/**
 * Track both client-side and server-side (dual tracking)
 */
export async function trackMetaDual(
  eventName: string,
  userData?: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    externalId?: string;
    source_url?: string;
  },
  customData?: Record<string, any>
) {
  // Client-side tracking
  trackMetaEvent(eventName, customData);

  // Server-side tracking (if user data is provided)
  if (userData) {
    await sendMetaConversionEvent(eventName, userData, customData);
  }
}
