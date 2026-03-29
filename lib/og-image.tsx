import { ImageResponse } from "next/og";

export const ogSize = {
  width: 1200,
  height: 630,
};

export function createOgImage({
  title,
  description,
  badge,
}: {
  title: string;
  description: string;
  badge: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          position: "relative",
          overflow: "hidden",
          background: "#f6f1e8",
          color: "#15151a",
          padding: "56px",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "1px solid rgba(21,21,26,0.08)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 10% 8%, rgba(247,208,113,0.52), transparent 30%), radial-gradient(circle at 88% 14%, rgba(190,206,255,0.45), transparent 24%), radial-gradient(circle at 86% 86%, rgba(244,182,129,0.3), transparent 24%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 28, letterSpacing: "-0.05em", fontWeight: 700 }}>Witness</div>
          <div
            style={{
              display: "flex",
              gap: 10,
              border: "1px solid rgba(21,21,26,0.12)",
              borderRadius: 999,
              padding: "10px 18px",
              fontSize: 18,
              background: "rgba(255,255,255,0.72)",
            }}
          >
            {badge}
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
          <div style={{ fontSize: 84, lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.07em" }}>{title}</div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: "#625d56", maxWidth: 860 }}>{description}</div>
        </div>
        <div style={{ position: "relative", display: "flex", gap: 14 }}>
          {["Built for iPhone", "Private beta", "Witness-approved streaks"].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(21,21,26,0.1)",
                borderRadius: 999,
                padding: "12px 18px",
                fontSize: 18,
                background: "rgba(255,255,255,0.62)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize
  );
}
