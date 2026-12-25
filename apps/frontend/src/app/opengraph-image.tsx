import { ImageResponse } from "next/og";

export const alt = "Najoomi – Authentic Islamic spiritual guidance and faith-based therapy online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image for pages that don't set their own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #15577a 0%, #0c3550 100%)",
          color: "#ffffff",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, color: "#fde68a", letterSpacing: 6, display: "flex" }}>NAJOOMI.IN</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.15, display: "flex" }}>
          Authentic Islamic Spiritual Guidance
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#e5e7eb", display: "flex" }}>
          Istikhara · Ilm-e-Ramal · Ruqyah · Dream Interpretation · Islamic Counseling
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#fde68a", display: "flex" }}>
          Verified practitioners · Private online consultations
        </div>
      </div>
    ),
    size
  );
}
