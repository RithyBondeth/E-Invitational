import { ImageResponse } from "next/og";

export const alt = "Engagement Ceremony — LON Sokponleu & SIN Morokot · 10 January 2027";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 15% 15%, rgba(194,182,214,0.42) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(189,224,244,0.42) 0%, transparent 45%), radial-gradient(circle at 50% 50%, #FDFED2 0%, #FAF6E9 65%)",
          color: "#212739",
          position: "relative",
          padding: 48,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "2px solid rgba(184, 142, 55, 0.65)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 40,
            border: "1px solid rgba(33, 39, 57, 0.16)",
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: 19,
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            color: "#8C661C",
            marginBottom: 22,
          }}
        >
          THE ENGAGEMENT CEREMONY · SIEM REAP, CAMBODIA
        </div>

        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 999,
            border: "1.5px solid #B88E37",
            background: "#212739",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            color: "#FDFED2",
            letterSpacing: "0.08em",
            marginBottom: 26,
          }}
        >
          S &amp; M
        </div>

        <div
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: "#212739",
            letterSpacing: "0.04em",
            display: "flex",
          }}
        >
          LON Sokponleu &amp; SIN Morokot
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 23,
            letterSpacing: "0.2em",
            color: "#4B5369",
            textTransform: "uppercase",
          }}
        >
          SUNDAY · 10 JANUARY 2027 · 7:30 AM
        </div>
      </div>
    ),
    { ...size }
  );
}
