import { ImageResponse } from "next/og";

export const alt = "ParkPulse — Smart Car Parking Management System";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(circle at 20% 15%, rgba(59, 130, 246, 0.28), transparent 45%), radial-gradient(circle at 85% 85%, rgba(30, 64, 175, 0.25), transparent 50%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "#ffffff",
                color: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              P
            </div>
            <span>ParkPulse</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.06)",
              fontSize: 18,
              color: "#d4d4d8",
            }}
          >
            Real-Time Parking Intelligence
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Parking, reimagined.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#a1a1aa",
            }}
          >
            Live Firestore slot availability, dynamic billing meter, UPI &amp; card
            checkout, 15-minute QR exit passes, and facility utilization heatmaps.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: 18,
            color: "#e4e4e7",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Live Slot Sync
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Automated Exit Billing
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Admin Heatmap &amp; Analytics
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
