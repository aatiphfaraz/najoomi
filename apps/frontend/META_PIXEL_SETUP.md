# Meta Pixel & Conversions API Setup

This document describes the Meta Pixel and Conversions API implementation for Najoomi.

## Overview

The implementation includes:

- **Client-side tracking** via Meta Pixel (standard pixel code)
- **Server-side tracking** via Meta Conversions API for better accuracy and privacy compliance
- **Dual tracking** for critical events (both client and server-side)

## Environment Variables

Add these to your `.env.local` or production environment:

```env
# Meta Pixel ID (required)
NEXT_PUBLIC_META_PIXEL_ID=473204305855898

# Meta Conversions API Access Token (required for server-side tracking)
META_ACCESS_TOKEN=your_access_token_here
```

### Getting Your Access Token

1. Go to [Meta Business Settings](https://business.facebook.com/settings)
2. Navigate to **Data Sources** > **Pixels**
3. Select your pixel
4. Go to **Settings** > **Conversions API**
5. Generate an access token with the following permissions:
   - `ads_management`
   - `business_management`

## Implementation Details

### Files Created

1. **`src/app/MetaPixelProvider.tsx`** - Client-side pixel initialization
2. **`src/app/api/meta-conversions/route.ts`** - Server-side Conversions API endpoint
3. **`src/app/lib/meta-pixel.ts`** - Utility functions for tracking events

### Tracking Events Implemented

#### Standard Events

- **PageView** - Automatically tracked on all pages via MetaPixelProvider
- **ViewContent** - Tracked on:
  - Service detail pages
  - Practitioner booking pages
- **InitiateCheckout** - Tracked when payment form is submitted
- **Purchase** - Tracked on booking success page
- **Schedule** - Tracked when a booking time slot is selected
- **Contact** - Tracked when contact form is submitted

#### Custom Events

- **PaymentInitiated** - Tracked when payment process starts

## Usage

### Basic Event Tracking

```typescript
import { trackMetaEvent } from "@/app/lib/meta-pixel";

// Track a standard event
trackMetaEvent("ViewContent", {
  content_name: "Service Name",
  content_ids: ["service-id"],
  content_type: "service",
});
```

### Dual Tracking (Client + Server)

```typescript
import { trackMetaDual } from "@/app/lib/meta-pixel";

// Track with both client and server-side
trackMetaDual(
  "Purchase",
  {
    email: "user@example.com",
    phone: "+1234567890",
    firstName: "John",
    lastName: "Doe",
    source_url: window.location.href,
  },
  {
    value: 100.0,
    currency: "INR",
    content_name: "Booking",
  }
);
```

### Server-Side Only Tracking

```typescript
import { sendMetaConversionEvent } from "@/app/lib/meta-pixel";

await sendMetaConversionEvent(
  "Purchase",
  {
    email: "user@example.com",
    phone: "+1234567890",
    firstName: "John",
    lastName: "Doe",
  },
  {
    value: 100.0,
    currency: "INR",
  }
);
```

## Pages with Tracking

1. **Homepage** - PageView (automatic)
2. **Service Pages** (`/services/[id]`) - ViewContent
3. **Booking Pages** (`/booking/[id]`) - ViewContent, Schedule
4. **Payment Modal** - InitiateCheckout
5. **Booking Success** (`/booking/success/[booking_id]`) - Purchase
6. **Contact Page** - Contact (on form submit)

## Testing

### Test Events

You can test events using Meta's [Event Testing Tool](https://business.facebook.com/events_manager2/list/pixel/473204305855898/test_events):

1. Go to Events Manager
2. Select your pixel
3. Click **Test Events**
4. Enter your website URL
5. Perform actions on your site to see events in real-time

### Debug Mode

To enable debug mode, add this to your browser console:

```javascript
fbq("set", "agent", "plugnplay,debug");
```

## Privacy & Compliance

- User data (email, phone) is hashed before sending to Meta
- Server-side tracking helps maintain accuracy even with ad blockers
- All tracking respects user privacy settings
- Consider implementing cookie consent if required by your jurisdiction

## Troubleshooting

### Events Not Showing

1. Check that `NEXT_PUBLIC_META_PIXEL_ID` is set correctly
2. Verify `META_ACCESS_TOKEN` is valid and has correct permissions
3. Check browser console for errors
4. Use Meta's Event Testing Tool to verify events are firing

### Server-Side Events Failing

1. Verify access token has correct permissions
2. Check server logs for API errors
3. Ensure user data is properly formatted (email/phone should be valid)
4. Verify pixel ID matches in both client and server code

## Additional Resources

- [Meta Pixel Documentation](https://developers.facebook.com/docs/meta-pixel)
- [Conversions API Documentation](https://developers.facebook.com/docs/marketing-api/conversions-api)
- [Event Parameters Reference](https://developers.facebook.com/docs/meta-pixel/reference)
