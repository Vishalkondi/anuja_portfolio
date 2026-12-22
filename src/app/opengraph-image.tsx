import { ImageResponse } from "next/og";
import { profile } from "@/data/resume";

export const alt = `${profile.name} — QA Engineer & SDET`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: 72 }}>
          <div style={{ fontSize: 34, color: "#4a4f4c" }}>Hi, I&apos;m</div>
          <div style={{ fontSize: 96, fontWeight: 800, color: "#0a0a0a", lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 38, fontWeight: 700, color: "#007a4e", marginTop: 24 }}>QA Engineer · SDET</div>
          <div style={{ fontSize: 28, color: "#4a4f4c", marginTop: 16 }}>Playwright · Selenium · Postman · CI/CD</div>
        </div>
        <div style={{ width: 360, background: "#00a86b", display: "flex", alignItems: "flex-end", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", bottom: -120, right: -80, width: 380, height: 380, borderRadius: 999, background: "#ffd6e0" }} />
          <div style={{ position: "absolute", top: 60, left: 60, width: 140, height: 140, borderRadius: 999, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, fontWeight: 800, color: "#00a86b" }}>{profile.initials}</div>
        </div>
      </div>
    ),
    size
  );
}
