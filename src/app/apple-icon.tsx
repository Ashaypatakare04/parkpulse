import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background:
            "linear-gradient(135deg, #09090b 0%, #111827 55%, #1d4ed8 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 104,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "-0.04em",
            fontFamily: "sans-serif",
          }}
        >
          P
        </div>
        <div
          style={{
            position: "absolute",
            top: 26,
            right: 26,
            width: 22,
            height: 22,
            borderRadius: 999,
            backgroundColor: "#38bdf8",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
