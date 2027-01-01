import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "PARI helps people book verified climbers for coconut and arecanut plucking in Kerala.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "pari_logo.png"));
  const logoSource = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "#F4EFE3",
          color: "#2B2118",
          fontFamily: "Arial",
          padding: 64,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -190,
            width: 520,
            height: 520,
            borderRadius: "50%",
            backgroundColor: "#E8DCC2",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: -310,
            width: 520,
            height: 520,
            borderRadius: "50%",
            backgroundColor: "#DCE4D1",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img
              src={logoSource}
              alt=""
              width={76}
              height={76}
              style={{ borderRadius: "50%" }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 36, fontWeight: 700 }}>PARI</span>
              <span
                style={{
                  color: "#6B6258",
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: 3,
                }}
              >
                HARVEST · ON DEMAND
              </span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span
              style={{
                color: "#A6542F",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 4,
              }}
            >
              KERALA&apos;S HARVEST PLATFORM
            </span>
            <span
              style={{
                maxWidth: 850,
                fontSize: 58,
                fontWeight: 700,
                lineHeight: 1.1,
              }}
            >
              Book verified climbers across Kerala
            </span>
            <span style={{ color: "#6B6258", fontSize: 25 }}>
              Coconut · Arecanut · Pepper · Coconut takeaway
            </span>
          </div>
          <div
            style={{
              borderTop: "1px solid #D9CFB8",
              paddingTop: 18,
              color: "#2F4A2E",
              fontSize: 19,
              fontWeight: 600,
            }}
          >
            Rs. 70 per tree · Cash on Service · No commission
          </div>
        </div>
      </div>
    ),
    size
  );
}
