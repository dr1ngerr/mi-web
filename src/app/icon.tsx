import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/ogFonts";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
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
          fontSize: 15,
          fontFamily: "Fraunces",
          borderRadius: 7,
        }}
      >
        AB
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
