"use client";
import { useEffect } from "react";
import { trackMetaEvent } from "../lib/meta-pixel";

interface ServicePageTrackerProps {
  serviceId: string;
  serviceTitle: string;
  serviceCategory?: string;
}

export function ServicePageTracker({
  serviceId,
  serviceTitle,
  serviceCategory,
}: ServicePageTrackerProps) {
  useEffect(() => {
    // Track ViewContent event when service page is viewed
    trackMetaEvent("ViewContent", {
      content_name: serviceTitle,
      content_ids: [serviceId],
      content_type: "service",
      content_category: serviceCategory || "Spiritual Services",
    });
  }, [serviceId, serviceTitle, serviceCategory]);

  return null;
}



