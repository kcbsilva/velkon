import { ImageResponse } from "next/og";

export const alt = "Velkon - Network Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#030712",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
        }}
      >
        <div
          style={{
            width: 72,
            height: 8,
            background: "#1AA05A",
            borderRadius: 4,
            marginBottom: 32,
          }}
        />
        <div style={{ fontSize: 72, fontWeight: 800, color: "white", letterSpacing: -2 }}>Velkon</div>
        <div style={{ fontSize: 36, color: "#9ca3af", marginTop: 16 }}>
          Network Solutions
        </div>
      </div>
    ),
    { ...size },
  );
}
