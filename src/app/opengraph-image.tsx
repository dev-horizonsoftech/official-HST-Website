import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { company } from "@/content/company";
import { home } from "@/content/home";

/*
 * The shared Open Graph image for every route: paper ground, the Home
 * headline, and the horizon with its ember marker at the Home position.
 * Colors are read from the design tokens in globals.css at build time, so the
 * card follows any change hs-cdo makes there. Text uses the renderer's bundled
 * sans face; the display face is not embedded (no font file in the repo).
 */

export const alt = `${company.name}. ${home.hero.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Home marker (src/app/page.tsx), in percent of the width. */
const MARKER = 62;
const HORIZON_Y = 430;
/** Sea-line offsets below the horizon, the HorizonField spacing scaled to the card. */
const SEA_LINES = [3, 6, 11, 17, 25, 35, 48, 66, 88, 117, 155];

const tokens = await readFile(join(process.cwd(), "src/app/globals.css"), "utf8");

function token(name: string): string {
  const match = tokens.match(new RegExp(`--color-${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`opengraph-image: token --color-${name} not found in globals.css`);
  return match[1].trim();
}

const paper = token("paper");
const ink = token("ink");
const inkSoft = token("ink-soft");
const ember = token("ember");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: paper,
          color: ink,
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, color: ink }}>
          <div style={{ display: "flex", position: "relative", width: 30, height: 30 }}>
            <div
              style={{ position: "absolute", left: 0, right: 0, top: 19, height: 2, backgroundColor: ink }}
            />
            <div
              style={{
                position: "absolute",
                left: 13,
                top: 7,
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: ember,
              }}
            />
          </div>
          {company.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            maxWidth: 900,
            fontSize: 68,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: ink,
          }}
        >
          {home.hero.title}
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: HORIZON_Y,
            height: 2,
            backgroundColor: ink,
            opacity: 0.85,
          }}
        />
        {SEA_LINES.map((offset, index) => (
          <div
            key={offset}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: HORIZON_Y + offset,
              height: 1,
              backgroundColor: inkSoft,
              opacity: 0.14 + index * 0.02,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: `${MARKER}%`,
            top: HORIZON_Y,
            bottom: 0,
            width: 2,
            backgroundColor: ember,
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `${MARKER}%`,
            top: HORIZON_Y - 9,
            width: 20,
            height: 20,
            marginLeft: -9,
            borderRadius: 9999,
            backgroundColor: ember,
            border: `5px solid ${paper}`,
          }}
        />
      </div>
    ),
    size,
  );
}
