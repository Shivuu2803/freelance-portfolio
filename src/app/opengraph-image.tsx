import { ImageResponse } from "next/og";

export const alt = "Shivansh Mishra — Freelance Software Engineer";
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
          padding: 72,
          background: "#faf8f4",
          color: "#16181d",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#16181d",
              color: "#faf8f4",
              fontWeight: 700,
            }}
          >
            SM
          </div>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#0f766e" }} />
          <span style={{ color: "#0f766e" }}>Available for freelance projects</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Software for your business,</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#0f766e" }}>built to stay up.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#5b6070" }}>
            Websites · Web apps · Payment & WhatsApp integrations
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5b6070" }}>
          <span>Shivansh Mishra — Freelance Software Engineer</span>
          <span>India · Remote worldwide</span>
        </div>
      </div>
    ),
    size,
  );
}
