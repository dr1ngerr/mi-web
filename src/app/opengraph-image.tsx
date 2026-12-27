import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/ogFonts";

export const alt = "Andrei Benedec: webs que consiguen clientes y sistemas que te devuelven horas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Lo que se ve al compartir la web por WhatsApp, LinkedIn o email. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "#f6f3ee",
          color: "#17140f",
          fontFamily: "Inter",
          borderBottom: "20px solid #8c1d2f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#17140f",
              color: "#f6f3ee",
              fontFamily: "Fraunces",
              fontSize: 27,
            }}
          >
            AB
          </div>
          Andrei Benedec
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces", fontSize: 74, lineHeight: 1.06, letterSpacing: -2.5 }}>
          <div>Webs que consiguen clientes.</div>
          <div style={{ color: "#8c1d2f", fontFamily: "Fraunces Italic" }}>Sistemas que te devuelven horas.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#4a443b" }}>
          <div>Auditoría gratis y precio cerrado por escrito</div>
          <div style={{ color: "#17140f" }}>andreibenedec.com</div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
