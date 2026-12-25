"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    _fbq?: any;
  }
}

export function MetaPixelProvider({ pixelId }: { pixelId: string }) {
  useEffect(() => {
    // Initialize Meta Pixel
    if (typeof window !== "undefined" && !window.fbq) {
      (function (f: any, b: any, e: string, v: string, n: any, t: any, s: any) {
        if (f.fbq) return;
        n = f.fbq = function (...args: any[]) {
          if (n.callMethod) {
            n.callMethod(...args);
          } else {
            n.queue.push(args);
          }
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js",
        undefined,
        undefined,
        undefined
      );

      // Wait a bit for fbq to be fully initialized
      setTimeout(() => {
        if (window.fbq) {
          window.fbq("init", pixelId);
          window.fbq("track", "PageView");
        }
      }, 100);
    } else if (typeof window !== "undefined" && window.fbq) {
      // If already initialized, just track PageView
      window.fbq("track", "PageView");
    }
  }, [pixelId]);

  return null;
}
