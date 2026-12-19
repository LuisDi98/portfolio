import { ImageResponse } from "next/og";

export const alt = "ForKode: Innovación fresca, resultados profesionales";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          background: "#0e1d29",
          padding: "90px",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 130, fontWeight: 700, letterSpacing: -3 }}>
          <span style={{ color: "#c1c2c3" }}>For</span>
          <span style={{ color: "#1172a1" }}>Kode</span>
          <span style={{ color: "#02c2e2", fontSize: 52, alignSelf: "flex-end", marginBottom: 22, marginLeft: 8 }}>&lt;/&gt;</span>
        </div>
        <div style={{ display: "flex", fontSize: 44, color: "#02c2e2" }}>Innovación fresca, resultados profesionales</div>
        <div style={{ display: "flex", fontSize: 32, color: "#c1c2c3" }}>Estudio fullstack con foco en UI/UX</div>
      </div>
    ),
    size,
  );
}
