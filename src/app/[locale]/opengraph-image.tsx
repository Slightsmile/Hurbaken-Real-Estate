import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Huurbaken — Direct buyers of rented property";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f1a2b",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://huurbaken.local/logo-horizontal-light.png"
            alt=""
            width={440}
            height={75}
            style={{ width: 440, height: "auto" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 68,
              color: "#f4f0e6",
              letterSpacing: "-0.035em",
              fontWeight: 600,
              lineHeight: 1.02,
              maxWidth: 900,
            }}
          >
            Direct buyers of rented residential property.
          </div>
          <div style={{ display: "flex", width: 120, height: 5, background: "#c7a77a" }} />
          <div style={{ fontSize: 26, color: "#f4f0e6", opacity: 0.6 }}>
            Personal · Discreet · Straightforward
          </div>
        </div>
      </div>
    ),
    size
  );
}
