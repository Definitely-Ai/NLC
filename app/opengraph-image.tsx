import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "New Life Church of Bonita Springs — We Love Bonita";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const symbolData = await readFile(
  join(process.cwd(), "public", "brand", "nlc-symbol.svg"),
  "base64",
);
const symbolSrc = `data:image/svg+xml;base64,${symbolData}`;

export default function OpenGraphImage() {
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
            "radial-gradient(circle at 90% 10%, #52AF82 0%, #0D6470 34%, #093D47 70%)",
          color: "#FDFCFA",
          padding: "68px 76px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            display: "flex",
            width: 18,
            height: "100%",
            background: "#FACA78",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 770,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                color: "#FCDCA3",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 6,
                textTransform: "uppercase",
              }}
            >
              New Life Church · Bonita Springs
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 30,
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: -3,
              }}
            >
              We Love Bonita
              <span style={{ color: "#FACA78" }}>.</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 28,
                maxWidth: 690,
                color: "#DCF2F3",
                fontSize: 30,
                lineHeight: 1.35,
              }}
            >
              <span>Making disciples of Jesus Christ</span>
              <span>in Bonita and beyond.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: "#FDFCFA",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            <span>Sunday Worship · 11:00 AM</span>
            <span
              style={{
                display: "flex",
                width: 9,
                height: 9,
                background: "#FACA78",
                transform: "rotate(45deg)",
              }}
            />
            <span>3971 Via Del Rey</span>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 72,
            top: 78,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 270,
            height: 390,
            border: "2px solid rgba(252,252,251,0.24)",
            borderRadius: 54,
            background: "rgba(252,252,251,0.94)",
            boxShadow: "0 30px 80px rgba(8,42,48,0.35)",
          }}
        >
          {/* Satori renders image data directly inside the generated PNG. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={symbolSrc}
            alt=""
            width={210}
            height={270}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
