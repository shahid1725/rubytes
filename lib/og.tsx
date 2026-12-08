import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "./site-config";
import { services } from "@/content/services";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const C = {
  ruby: "#B0123B",
  onyx: "#120E12",
  gold: "#C9A45C",
  garnet: "#6E0B26",
  ivory: "#FAF6F2",
  mist: "#B7AEB4",
  line: "#33292F",
};

// Small byte-gem illustration (not the logo) for the right side of the card.
const ROWS = [
  [2, 3, 4, 5, 6],
  [1, 2, 3, 4, 5, 6, 7],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [1, 2, 3, 4, 5, 6, 7],
  [2, 3, 4, 5, 6],
  [3, 4, 5],
  [4],
];

/** Branded Open Graph / Twitter card using the official logo file from /public/brand. */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  // Sync reads keep these routes prerenderable at build time.
  const font = readFileSync(join(process.cwd(), "assets/fonts/SpaceGrotesk-Bold.ttf"));
  const logo = readFileSync(join(process.cwd(), "public/brand/rubytes-logo-horizontal-dark.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  const size = 26;
  const pitch = 33;
  const fontSize = title.length > 60 ? 56 : title.length > 36 ? 66 : 80;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: C.onyx,
        backgroundImage: "radial-gradient(circle at 80% 40%, rgba(176,18,59,0.34) 0%, rgba(176,18,59,0) 42%)",
        color: C.ivory,
        fontFamily: "Space Grotesk",
        position: "relative",
      }}
    >
      {/* Byte gem */}
      <div
        style={{
          position: "absolute",
          right: 96,
          top: 170,
          display: "flex",
          width: 9 * pitch,
          height: 7 * pitch,
        }}
      >
        {ROWS.flatMap((cols, r) =>
          cols.map((c) => (
            <div
              key={`${r}-${c}`}
              style={{
                position: "absolute",
                left: c * pitch,
                top: r * pitch,
                width: size,
                height: size,
                borderRadius: 6,
                background:
                  r <= 1
                    ? c <= 4
                      ? C.ruby
                      : "#8F0F31"
                    : r === 2
                      ? c % 2
                        ? "#8F0F31"
                        : C.ruby
                      : c < 4
                        ? "#8F0F31"
                        : c === 4
                          ? C.ruby
                          : C.garnet,
                display: "flex",
              }}
            />
          )),
        )}
        <div
          style={{
            position: "absolute",
            left: 7 * pitch + 34,
            top: -78,
            width: size,
            height: size,
            borderRadius: 6,
            background: C.gold,
            boxShadow: "0 0 40px 8px rgba(201,164,92,0.45)",
            display: "flex",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          width: "100%",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" height={44} style={{ height: 44 }} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: C.gold,
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 3, background: C.gold, display: "flex" }} />
            {eyebrow}
          </div>
          <div style={{ marginTop: 22, fontSize, lineHeight: 1.04, letterSpacing: -2, display: "flex" }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: C.mist, fontSize: 22 }}>
          <span>{services.map((x) => x.shortTitle).join("  ·  ")}</span>
          <span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: [{ name: "Space Grotesk", data: font, style: "normal", weight: 700 }] },
  );
}
