"use client";
import React from "react";

const GOOGLE_CLIENT_ID = "727044951118-214r44g2kprv9c4eapjngghtpo7i73te.apps.googleusercontent.com";
const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/calendar.events",
].join(" ");

function getAuthUrl() {
  // if (typeof window === "undefined") return "#";
  const redirectUri = "https://www.najoomi.in/api/auth/callback/google";
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID || "",
    redirect_uri: redirectUri,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    scope: SCOPES,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

export default function GoogleOAuthPage() {
  return (
    <div className="under-nav flex flex-col items-center justify-center min-h-[70vh] bg-cream px-4 pb-16">
      <div className="card p-8 md:p-10 max-w-lg w-full flex flex-col items-center">
        <div className="mb-4 font-display text-3xl font-semibold text-primary text-center flex items-center gap-2">
          Google Calendar OAuth
        </div>
        <p className="mb-6 text-mute text-center">Login with your Google account to generate a fresh token for Najoomi's calendar integration.<br /><span className="text-xs opacity-70">(You will copy the token JSON and paste it into your .env file.)</span></p>
        <a
          href={getAuthUrl()}
          className="btn btn-blue"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="inline-block align-middle" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="12" fill="#fff" /><path d="M21.805 12.082c0-.638-.057-1.252-.164-1.84H12v3.481h5.495a4.7 4.7 0 0 1-2.037 3.085v2.56h3.295c1.93-1.779 3.052-4.398 3.052-7.286z" fill="#4285F4" /><path d="M12 22c2.43 0 4.47-.81 5.96-2.19l-3.295-2.56c-.91.61-2.07.97-3.365.97-2.587 0-4.782-1.75-5.57-4.09H2.57v2.58A9.998 9.998 0 0 0 12 22z" fill="#34A853" /><path d="M6.43 13.13A5.996 5.996 0 0 1 6 12c0-.39.07-.77.13-1.13v-2.58H2.57A9.998 9.998 0 0 0 2 12c0 1.64.39 3.19 1.07 4.53l3.36-2.58z" fill="#FBBC05" /><path d="M12 6.68c1.32 0 2.5.45 3.43 1.33l2.57-2.57C16.47 3.81 14.43 3 12 3A9.998 9.998 0 0 0 2.57 7.87l3.36 2.58C7.22 8.43 9.41 6.68 12 6.68z" fill="#EA4335" /></svg>
          Login with Google
        </a>
      </div>
    </div>
  );
}
