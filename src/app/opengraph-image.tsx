
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;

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
          backgroundColor: "#101722",
          color: "#f1f5f9",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 24,
            color: "#9dbdf2",
            letterSpacing: 3,
          }}
        >
          PERSONAL PORTFOLIO
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Md. Mahfuz Hossain
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#9dbdf2",
              marginTop: 12,
            }}
          >
            Software Developer &amp; Researcher
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#a3b1c4",
              marginTop: 28,
            }}
          >
            Software Engineering · Artificial Intelligence
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2c3a4d",
            paddingTop: 24,
            fontSize: 22,
            color: "#a3b1c4",
          }}
        >
          <span>Bangladesh</span>
          <span>Explore my work and research</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
