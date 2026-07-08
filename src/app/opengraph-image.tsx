import { ImageResponse } from "next/og";

export const alt = "Danila Barkar - Automation & Integration Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #ecfeff 0%, #f8fafc 56%, #eef2ff 100%)",
          color: "#020617",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -140,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(20, 184, 166, 0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -180,
            width: 560,
            height: 560,
            borderRadius: 999,
            background: "rgba(14, 165, 233, 0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 112,
            top: 86,
            width: 260,
            height: 260,
            borderRadius: 999,
            background: "rgba(167, 139, 250, 0.14)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "72px 84px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#0f766e",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.8,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                background: "#14b8a6",
              }}
            />
            Automation & Integration Developer
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: -1,
              }}
            >
              Danila Barkar
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                maxWidth: 780,
                color: "#334155",
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.24,
              }}
            >
              Workflow automation, API integrations and internal tools
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderTop: "2px solid rgba(15, 23, 42, 0.12)",
              paddingTop: 28,
              color: "#475569",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            <span>Workflow automation</span>
            <span>API integrations</span>
            <span>Telegram bots</span>
            <span>Internal tools</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
