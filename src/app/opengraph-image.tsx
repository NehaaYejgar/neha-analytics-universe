import { ImageResponse } from "next/og";

export const alt = "Neha A. Yejgar — Business, Data & BI Analyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", color: "#f7fbff", background: "#07101f", padding: "76px", position: "relative", overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", background: "radial-gradient(circle at 80% 20%, rgba(99,230,190,.22), transparent 30%), radial-gradient(circle at 25% 80%, rgba(128,112,255,.22), transparent 36%)" }} />
      <div style={{ position: "absolute", right: "70px", bottom: "70px", width: "390px", height: "350px", display: "flex", alignItems: "flex-end", gap: "16px", borderBottom: "2px solid rgba(99,230,190,.55)" }}>
        {[170, 245, 115, 300, 205].map((height, index) => <div key={index} style={{ width: "58px", height: `${height}px`, display: "flex", background: index === 3 ? "linear-gradient(#63e6be,#243452)" : "linear-gradient(#304466,#152238)", border: "1px solid rgba(162,183,216,.35)", borderRadius: "12px 12px 0 0" }} />)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: "760px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "24px", color: "#9bb2d0", textTransform: "uppercase", letterSpacing: "4px" }}><div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#63e6be", boxShadow: "0 0 30px #63e6be" }} /> The Analytics Universe</div>
        <div style={{ marginTop: "55px", fontSize: "72px", lineHeight: 1.03, fontWeight: 700, letterSpacing: "-3px" }}>Turning business data into decisions that matter.</div>
        <div style={{ marginTop: "38px", fontSize: "30px", color: "#bdd0e8" }}>Neha A. Yejgar · Business, Data & BI Analyst</div>
        <div style={{ marginTop: "auto", fontSize: "22px", color: "#7f96b4" }}>SQL · Python · Power BI · Excel · Business Analysis · QA</div>
      </div>
    </div>,
    size,
  );
}
