import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { META_PIXEL_ID } from "../../lib/meta-pixel";

// Hash function for Meta Conversions API (SHA-256)
function hashData(data: string): string {
  return crypto
    .createHash("sha256")
    .update(data.toLowerCase().trim())
    .digest("hex");
}

// Normalize phone number (remove spaces, dashes, etc.)
function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, "");
}

// Meta Conversions API endpoint
// This sends server-side events to Meta for better tracking accuracy
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { eventName, eventId, userData, customData } = body;

    if (!eventName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Credentials come from the server environment only. They are never
    // accepted from the request, so the token is not exposed to browsers and
    // this route cannot be used to send events to someone else's pixel.
    const pixelId = META_PIXEL_ID;
    const accessToken = process.env.META_ACCESS_TOKEN;
    if (!accessToken) {
      console.warn("[Meta Conversions API] META_ACCESS_TOKEN is not set; skipping server-side event");
      return NextResponse.json({ success: false, skipped: true });
    }

    // Get client IP and user agent from request
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "0.0.0.0";
    const userAgent = req.headers.get("user-agent") || "";

    // Prepare the event data for Meta Conversions API
    const eventData = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id:
            eventId ||
            `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          event_source_url: userData?.source_url || "",
          action_source: "website",
          user_data: {
            client_ip_address: clientIp,
            client_user_agent: userAgent,
            ...(userData?.email && {
              em: hashData(userData.email), // Email (SHA-256 hashed)
            }),
            ...(userData?.phone && {
              ph: hashData(normalizePhone(userData.phone)), // Phone (SHA-256 hashed, normalized)
            }),
            ...(userData?.firstName && {
              fn: hashData(userData.firstName), // First name (SHA-256 hashed)
            }),
            ...(userData?.lastName && {
              ln: hashData(userData.lastName), // Last name (SHA-256 hashed)
            }),
            ...(userData?.externalId && {
              external_id: userData.externalId,
            }),
          },
          custom_data: customData || {},
        },
      ],
      access_token: accessToken,
    };

    // Send to Meta Conversions API
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("[Meta Conversions API] Error:", result);
      return NextResponse.json(
        { error: "Failed to send event to Meta", details: result },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      events_received: result.events_received || 0,
    });
  } catch (error) {
    console.error("[Meta Conversions API] Exception:", error);
    return NextResponse.json(
      { error: "Internal server error", message: (error as Error).message },
      { status: 500 }
    );
  }
}
