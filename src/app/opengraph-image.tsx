import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["Laravel", "React", "Kotlin", "Networking"];

// Gambar share preview (LinkedIn, WhatsApp, X, dll.), dibuat otomatis saat build.
export default async function OpenGraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/profile.jpeg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 72px",
          color: "#e6edf7",
          background:
            "radial-gradient(ellipse 60% 70% at 100% 0%, rgba(37,99,235,0.6) 0%, rgba(8,13,25,0) 70%), radial-gradient(ellipse 40% 50% at 0% 100%, rgba(6,182,212,0.25) 0%, rgba(8,13,25,0) 70%), #080d19",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(34,197,94,0.14)",
                border: "2px solid rgba(34,197,94,0.5)",
                color: "#4ade80",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#4ade80" }} />
              Open to work
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 60, fontWeight: 800, lineHeight: 1.05, whiteSpace: "nowrap", color: "#ffffff" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 38, color: "#60a5fa" }}>
            Software Developer · IT Support
          </div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 26, color: "#8fa3c0" }}>
            Web apps, mobile apps, and IT infrastructure.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
            {tags.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  padding: "8px 20px",
                  borderRadius: 999,
                  border: "2px solid rgba(96,165,250,0.3)",
                  background: "rgba(17,27,45,0.8)",
                  color: "#60a5fa",
                  fontSize: 24,
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 26, color: "#8fa3c0" }}>
            raksportofolio.vercel.app
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 300,
            height: 400,
            borderRadius: 40,
            padding: 8,
            background: "linear-gradient(135deg, #60a5fa, #2563eb 55%, #06b6d4)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            width={284}
            height={384}
            style={{ width: 284, height: 384, borderRadius: 32, objectFit: "cover" }}
            alt=""
          />
        </div>
      </div>
    ),
    size,
  );
}
