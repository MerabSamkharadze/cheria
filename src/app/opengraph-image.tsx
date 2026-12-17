import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_LINE, OG_WORDMARK } from "./og-copy";

/**
 * The share card.
 *
 * PROJECT.md's whole premise is that this site is "the place a person lands
 * after a reel" — which means the link is pasted into a bio, a story and a
 * DM far more often than it is typed. Until this file, every one of those
 * pastes rendered as a grey box: only the product pages carried an
 * `openGraph.images`, and the home page is the one that gets shared.
 *
 * Per the file convention, this applies to every route that does not set its
 * own `openGraph.images` — so the PDPs keep their own photograph and
 * everything else (home, /shop, collections, help pages) gets this one.
 *
 * Three constraints shaped it, all documented in
 * `node_modules/next/dist/docs/app/api-reference/functions/image-response.md`:
 *
 *   1. **Satori reads `ttf`, `otf` and `woff` — never `woff2`.** Every font
 *      in this repo is woff2, so neither FiraGO nor the next/font copy of
 *      Noto can be reused here. `public/og/og-*.ttf` are Google's own subsets
 *      of Noto Sans Georgian, requested with `&text=` for exactly the
 *      characters on this card and at exactly the axis positions the header
 *      uses (wdth 75 / wght 700 for the wordmark). 2.4 KB and 7.5 KB.
 *      **The words live in `og-copy.ts` and the subsets are cut from it by
 *      `pnpm og`.** A letter that is not in the subset renders as nothing,
 *      so the two must be changed together.
 *   2. **500 KB for the whole bundle**, fonts and images included. Hence the
 *      pre-cropped 528×630 photograph (80 KB) rather than the 1200×1500
 *      original.
 *   3. **Satori needs an explicit `display: flex`** on anything with more
 *      than one child.
 *
 * The layout is the site's own: a sand panel with the lockup and one true
 * sentence, a hairline, and the photograph as a full-bleed block beside it.
 * No text over the photo, so nothing depends on the crop staying legible.
 */
export const alt = "ჩერია ფოტინე — ხელნაკეთი ნაქსოვი. ვარსკვლავიანი ბალაკლავა მოდელზე.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (file: string) => readFile(join(process.cwd(), "public/og", file));

// Module scope: the card does not depend on request data, so these are read
// once at build time rather than per image.
const [caps, text, photo] = await Promise.all([
  asset("og-caps.ttf"),
  asset("og-text.ttf"),
  asset("card-photo.jpg"),
]);

/** BrandMark's daisy, inlined: six ellipses and the marigold eye. Satori
 *  renders an SVG data URI but not a React <svg> tree, so the geometry is
 *  written out here rather than imported. Keep it in step with BrandMark. */
const DAISY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${Array.from(
  { length: 6 },
  (_, i) =>
    `<ellipse cx="50" cy="24" rx="10" ry="16" fill="#566324" transform="rotate(${i * 60} 50 50)"/>`,
).join("")}<circle cx="50" cy="50" r="11" fill="#e3a11c"/></svg>`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f4f1e6" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 672,
            padding: "0 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <img
              src={`data:image/svg+xml;base64,${Buffer.from(DAISY).toString("base64")}`}
              width={82}
              height={82}
              alt=""
            />
            <span
              style={{
                fontFamily: "Cheria Caps",
                fontSize: 62,
                letterSpacing: "0.06em",
                color: "#2b2419",
              }}
            >
              {OG_WORDMARK}
            </span>
          </div>

          <div style={{ display: "flex", width: 96, height: 2, background: "#566324", margin: "40px 0" }} />

          <div
            style={{
              display: "flex",
              fontFamily: "Cheria Text",
              fontSize: 34,
              lineHeight: 1.45,
              color: "#5c5240",
              maxWidth: 480,
            }}
          >
            {OG_LINE}
          </div>
        </div>

        <img
          src={`data:image/jpeg;base64,${photo.toString("base64")}`}
          width={528}
          height={630}
          alt=""
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cheria Caps", data: caps, style: "normal", weight: 700 },
        { name: "Cheria Text", data: text, style: "normal", weight: 400 },
      ],
    },
  );
}
