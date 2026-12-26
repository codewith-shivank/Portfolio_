import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Shivank — Full-Stack Developer";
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
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#17211f",
          color: "#f1eee7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#b8f56d",
          }}
        >
          <span>CodeWithShivank</span>
          <span>Portfolio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            Shivank.
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#d7d3c8",
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            Full-stack MERN developer building web applications and interactive
            browser experiences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#9ca39d",
          }}
        >
          <span>React</span>
          <span>·</span>
          <span>TypeScript</span>
          <span>·</span>
          <span>Next.js</span>
          <span>·</span>
          <span>Three.js</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
