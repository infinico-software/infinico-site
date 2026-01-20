import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Optional customization via query params
  const title = searchParams.get("title") || "Software engineered for speed.";
  const subtitle =
    searchParams.get("subtitle") || "Products and platforms that feel instant.";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000000",
        backgroundImage:
          "radial-gradient(circle at 25% 25%, rgba(34, 211, 238, 0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
        padding: "60px",
      }}
    >
      {/* Grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {/* Logo text */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span>Infinico</span>
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #22d3ee, #8b5cf6)",
            }}
          />
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: "#ffffff",
            marginBottom: 16,
            maxWidth: 900,
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            color: "rgba(255, 255, 255, 0.6)",
            maxWidth: 700,
          }}
        >
          {subtitle}
        </div>

        {/* Domain */}
        <div
          style={{
            fontSize: 24,
            color: "rgba(34, 211, 238, 0.8)",
            marginTop: 48,
            letterSpacing: "0.05em",
          }}
        >
          infinicosoftware.com
        </div>
      </div>

      {/* Bottom gradient line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "linear-gradient(90deg, #22d3ee, #8b5cf6, #22d3ee)",
        }}
      />
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
