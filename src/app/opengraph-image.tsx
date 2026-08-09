import { ImageResponse } from "next/og";

export const alt = "Neha Yejgar — Business Intelligence, Data Analytics, and Business Analysis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        color: "#171817",
        background: "#F5F2EB",
        padding: "72px 78px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 96,
          display: "flex",
          width: 1,
          height: "100%",
          background: "rgba(23,24,23,.14)",
        }}
      />
      <div style={{ display: "flex", width: "100%", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            color: "#183D35",
            fontFamily: "Arial, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          NEHA YEJGAR
        </div>
        <div style={{ display: "flex", maxWidth: 950, marginTop: 82, flexDirection: "column", fontSize: 66, lineHeight: 0.98, letterSpacing: -3 }}>
          <span>Curious about the question.</span>
          <span style={{ color: "#183D35", marginTop: 9 }}>Serious about finding the answer.</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            color: "#5C5B57",
            fontFamily: "Arial, sans-serif",
            fontSize: 20,
          }}
        >
          Business Intelligence · Data Analytics · Business Analysis · Project Management
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 78,
          bottom: 72,
          display: "flex",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#A78658",
        }}
      />
    </div>,
    size,
  );
}
