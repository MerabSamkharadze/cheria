/**
 * Refetches the share card's font subsets. No dependencies, as with
 * `make-icons.mjs` — Node's own fetch and the Google Fonts CSS API.
 *
 * Why this exists: `next/og` (Satori) reads ttf, otf and woff but **not
 * woff2**, and every font in `public/fonts/` is woff2. So the card cannot
 * reuse FiraGO or the next/font copy of Noto, and carries its own pair of
 * TTFs instead — cut with `&text=` to the exact characters on the card, at
 * the exact axis positions the header uses. 2.4 KB and 7.5 KB rather than
 * the ~300 KB a full Georgian face would cost against ImageResponse's
 * 500 KB budget.
 *
 * The strings come from `src/app/og-copy.ts`, so the subset cannot drift
 * from the card. Google serves `format('truetype')` to a plain client and
 * woff2 to a browser UA — hence the explicit curl-ish User-Agent.
 *
 *   node scripts/make-og-fonts.mjs      (or `pnpm og`)
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const UA = { "User-Agent": "curl/8" };
const root = process.cwd();

const copy = await readFile(join(root, "src/app/og-copy.ts"), "utf8");
const pick = (name) => {
  const match = copy.match(new RegExp(`export const ${name} = "([^"]+)"`));
  if (!match) throw new Error(`${name} not found in src/app/og-copy.ts`);
  return match[1];
};

/** The glyph set, deduplicated and sorted so the URL is stable between runs. */
const chars = (text) => [...new Set(text)].sort().join("");

async function subset({ family, text, out }) {
  const url =
    `https://fonts.googleapis.com/css2?family=${family}` +
    `&text=${encodeURIComponent(chars(text))}`;
  const css = await fetch(url, { headers: UA }).then((r) => r.text());
  const src = css.match(/src: url\((.*?)\) format\('truetype'\)/);
  if (!src) throw new Error(`no truetype source for ${family}:\n${css}`);
  const font = Buffer.from(await fetch(src[1], { headers: UA }).then((r) => r.arrayBuffer()));
  await writeFile(join(root, "public/og", out), font);
  console.log(`${out.padEnd(14)} ${String(font.length).padStart(6)} bytes  ${family}`);
}

// wdth 75 / wght 700 is the Wordmark's own setting (BrandMark.tsx); the line
// is the body face at 400.
await subset({
  family: "Noto+Sans+Georgian:wdth,wght@75,700",
  text: pick("OG_WORDMARK"),
  out: "og-caps.ttf",
});
await subset({
  family: "Noto+Sans+Georgian:wght@400",
  text: pick("OG_LINE"),
  out: "og-text.ttf",
});
