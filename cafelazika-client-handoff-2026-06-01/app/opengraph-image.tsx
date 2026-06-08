import { ImageResponse } from "next/og";

export const alt = "Cafe Lazika tea culture, cafes, and franchise opportunities";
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
          alignItems: "flex-start",
          background: "linear-gradient(135deg, #17231d 0%, #314437 58%, #8a6f4f 100%)",
          color: "#f6efe1",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "2px solid rgba(246, 239, 225, 0.7)",
            borderRadius: "999px",
            display: "flex",
            fontSize: "22px",
            letterSpacing: "0.25em",
            padding: "14px 24px",
          }}
        >
          LAZIKA TEA CULTURE
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: "92px", fontWeight: 700, letterSpacing: "-0.04em" }}>
            Cafe Lazika
          </div>
          <div style={{ display: "flex", fontSize: "34px", opacity: 0.9 }}>
            Tea-led cafes, warm tables, and franchise opportunities.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
