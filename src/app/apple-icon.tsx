import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/ogFonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#17140f",
          color: "#f6f3ee",
          fontSize: 82,
          fontFamily: "Fraunces",
          borderRadius: 0,
        }}
      >
        AB
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
