import { ImageResponse } from "next/og";
import { site } from "@/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#1e1f22",
          color: "#f2f3f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: 16, marginBottom: 40 }}>
          {["/ping", "/help", "/example"].map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 12,
                background: "#313338",
                color: "#dbdee1",
                fontSize: 28,
              }}
            >
              {name}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          Next.js Discord Bot Boilerplate
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 36, color: "#949ba4" }}>
          Serverless slash commands on Vercel
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            width: 180,
            height: 10,
            borderRadius: 5,
            background: "#5865f2",
          }}
        />
      </div>
    ),
    size
  );
}
