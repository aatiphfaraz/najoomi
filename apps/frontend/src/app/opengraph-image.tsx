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
          background: "linear-gradient(135deg, #07283a 0%, #0d3b55 55%, #15577a 100%)",
          color: "#f6efe0",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 36, color: "#d9b676", letterSpacing: 10, display: "flex" }}>NAJOOMI.IN</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.15, display: "flex" }}>
          Authentic Islamic Spiritual Guidance
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#b9cbd6", display: "flex" }}>
          Istikhara · Ilm-e-Ramal · Ruqyah · Dream Interpretation · Islamic Counseling
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#d9b676", display: "flex" }}>
          Verified practitioners · Private online consultations
        </div>
      </div>
    ),
    size
  );
}
