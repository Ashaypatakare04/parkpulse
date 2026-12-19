import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 42,
          background:
            "linear-gradient(135deg, #09090b 0%, #111827 55%, #1d4ed8 100%)",
          border: "4px solid rgba(255, 255, 255, 0.16)",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 112,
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
            top: 28,
            right: 28,
            width: 24,
            height: 24,
            borderRadius: 999,
            backgroundColor: "#38bdf8",
            boxShadow: "0 0 16px #38bdf8",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
