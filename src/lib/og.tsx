import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function renderOgImage(lines: string[], subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: "#12263f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: 18, height: "100%", background: "#1f4e89" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#1f4e89",
            }}
          >
            JOP Realty, LLC
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              fontSize: 60,
              lineHeight: 1.08,
              fontWeight: 600,
            }}
          >
            {lines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "auto",
              fontSize: 28,
              color: "#4a5d72",
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              fontSize: 28,
              color: "#1f4e89",
            }}
          >
            (610) 813-1014
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
