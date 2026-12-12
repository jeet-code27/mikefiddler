import { ImageResponse } from "next/og";

// Default share image for every page that doesn't set its own (blog posts use their featured image).
export const alt = "Mike Fiddler Training & Coaching: win more listings without paying for leads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(60% 70% at 90% 10%, rgba(0,155,193,0.45), transparent 70%), #0c2431",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: "#e8b54a", fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#e8b54a" }} />
          Mike Fiddler Training &amp; Coaching
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, maxWidth: 980 }}>
          Win more listings without paying for leads.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#c9d7de" }}>
          Real estate coaching on Zoom · Free Friday call, 9 AM ET · mikefiddler.com
        </div>
      </div>
    ),
    size,
  );
}
