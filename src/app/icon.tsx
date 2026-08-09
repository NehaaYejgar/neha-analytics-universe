import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#07101f", background: "linear-gradient(135deg,#63e6be,#9b8cff)", borderRadius: "16px", fontSize: "25px", fontWeight: 800 }}>NY</div>,
    size,
  );
}
