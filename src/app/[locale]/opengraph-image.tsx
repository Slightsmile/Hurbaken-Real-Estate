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
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#173b32",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderLeft: "12px solid #f4f0e7",
              borderTop: "12px solid #f4f0e7",
              borderRight: "12px solid #f4f0e7",
              marginTop: 20,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ width: 16, height: 16, background: "#c7a77a" }} />
              <div style={{ width: 16, height: 16, background: "#c7a77a" }} />
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <div style={{ width: 16, height: 16, background: "#c7a77a" }} />
              <div style={{ width: 16, height: 16, background: "#c7a77a" }} />
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 96,
              color: "#f4f0e7",
              letterSpacing: "-0.02em",
              fontWeight: 700,
            }}
          >
            Huurbaken
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#f4f0e7",
              opacity: 0.75,
              maxWidth: 800,
            }}
          >
            Direct purchase of rented residential property. Personal, discreet,
            straightforward.
          </div>
          <div style={{ display: "flex", width: 120, height: 6, background: "#c7a77a" }} />
        </div>
      </div>
    ),
    size
  );
}
