#!/usr/bin/env node
/**
 * Regenerates the app icons:
 *
 *   src/app/favicon.ico      16/32/48px frames   tab strip, bookmarks, legacy
 *   src/app/icon.png         96×96               Google's search-result icon
 *   src/app/icon.svg         vector              modern browsers, any size
 *   src/app/apple-icon.png   180×180             iOS home screen
 *
 *   node scripts/make-icons.mjs      (or: pnpm icons)
 *
 * Next's file conventions pick all three up from src/app and write the <link>
 * tags themselves — see node_modules/next/dist/docs/app/api-reference/
 * file-conventions/metadata/app-icons.md. Nothing imports these files.
 *
 * The mark is the daisy from src/components/texture/Motif.tsx — one of the
 * crochet motifs the brand actually makes — in sand on a full-bleed moss tile
 * with a marigold centre. The icons therefore come out of the same asset set
 * as the site instead of being a new symbol, and they carry the three
 * interface colours rather than any yarn colour (see DESIGN.md: yarn colour
 * is product data and never paints the interface).
 *
 * Why a generator and not a drawing app: these are derivatives of geometry
 * that already lives in the codebase, so they should be reproducible from it.
 * A 16px canvas also needs its own tuning, and tuning is only reviewable if
 * the numbers are written down.
 *
 * Five decisions worth keeping:
 *
 * 1. Moss ground, not sand. A sand tile is invisible against a light browser
 *    tab strip; the dark olive chip holds on both light and dark Chrome. On
 *    iOS it matters twice over — transparency there renders as black.
 * 2. Two geometries, not one. TAB pushes the motif to the edges because 16px
 *    has no pixels to spare on margin; APP uses Motif.tsx's own proportions,
 *    because a home-screen icon is read at 60px+ and wants air. Square, no
 *    inset, no radius: iOS applies its own mask, and the design system puts
 *    border-radius: 0 on everything but swatches.
 * 3. favicon.ico and icon.svg share TAB on purpose. A browser may pick either
 *    one, and a tab should not change shape depending on which it picked.
 * 4. icon.png exists for Google and for nothing else. Google Search reads
 *    BMP, GIF, ICO, PNG, JPEG, PPM and TIFF favicons — **not SVG** — and it
 *    keeps one favicon per hostname, so a head that offers a vector next to
 *    an .ico asks a crawler to pick, and one of the two options is a file it
 *    cannot read. The raster goes first in the head for that reason. 96px
 *    because the guidance is "larger than 48x48"; TAB geometry because the
 *    result row is rescaled to 16px, which is exactly what TAB is tuned for.
 *    Browsers are untouched: they still take the SVG's sizes="any". See
 *    docs/SEO.md, "The favicon Google could not read".
 * 5. A hook-and-yarn-ball mark was tried first and does not survive 16px: the
 *    hook degrades into a 1px tick and the ball reads as a plain disc. Don't
 *    re-litigate it without looking at a 16px render. The header used to carry
 *    that mark; it now shares this daisy via layout/BrandMark.tsx, drawn moss
 *    on sand rather than sand on moss.
 *
 * The .ico frames are BMP (the original ICO payload, which every consumer
 * reads) rather than PNG — it keeps the writer trivial and the whole file is
 * 15 KB. The .png is written here too, so the only dependency is node:zlib.
 */
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = join(ROOT, "src", "app");

/** Interface colours — must track the @theme tokens in src/app/globals.css. */
const MOSS = [0x56, 0x63, 0x24]; // --color-moss
const SAND = [0xf4, 0xf1, 0xe6]; // --color-sand
const MARIGOLD = [0xe3, 0xa1, 0x1c]; // --color-marigold
const hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");

/**
 * Six petals around a centre, in Motif.tsx's 0..100 user space. `cy` is the
 * petal's centre before rotation, so 50 - cy is how far out it sits.
 */
const PETALS = 6;
/** Tab: tips reach 49 of 50 — at 16px, margin is dead canvas. */
const TAB = { cy: 21, rx: 13, ry: 20, eye: 14 };
/** Home screen: Motif.tsx's proportions at 0.88, tips reach 37 of 50. */
const APP = { cy: 27.1, rx: 8.8, ry: 14.1, eye: 9.7 };

/** Samples per pixel axis. 8 means 64 coverage samples, i.e. clean edges. */
const SS = 8;

/** Colour of one sample point, in user space. */
function colourAt(x, y, g) {
  const dx = x - 50;
  const dy = y - 50;
  if (dx * dx + dy * dy <= g.eye * g.eye) return MARIGOLD;
  for (let i = 0; i < PETALS; i++) {
    // Rotate the sample into the petal's own frame rather than rotating the
    // petal: an axis-aligned ellipse test is exact at any scale.
    const a = (i * 2 * Math.PI) / PETALS;
    const px = dx * Math.cos(a) + dy * Math.sin(a);
    const py = -dx * Math.sin(a) + dy * Math.cos(a);
    const u = px / g.rx;
    const v = (py + 50 - g.cy) / g.ry;
    if (u * u + v * v <= 1) return SAND;
  }
  return MOSS;
}

/** One frame as a flat RGB array, row major, top-down. */
function render(size, g) {
  const px = new Uint8Array(size * size * 3);
  const n = SS * SS;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let gr = 0;
      let b = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const c = colourAt(
            ((x * SS + sx + 0.5) * 100) / (size * SS),
            ((y * SS + sy + 0.5) * 100) / (size * SS),
            g,
          );
          r += c[0];
          gr += c[1];
          b += c[2];
        }
      }
      const o = (y * size + x) * 3;
      px[o] = Math.round(r / n);
      px[o + 1] = Math.round(gr / n);
      px[o + 2] = Math.round(b / n);
    }
  }
  return px;
}

/* ── favicon.ico ─────────────────────────────────────────────────────────── */

/** BITMAPINFOHEADER + bottom-up BGRA + a zeroed AND mask. */
function dib(size, px) {
  const maskRow = Math.ceil(size / 8 / 4) * 4; // mask rows pad to 4 bytes
  const xor = size * size * 4;
  const and = maskRow * size;
  const buf = Buffer.alloc(40 + xor + and);
  buf.writeUInt32LE(40, 0); // header size
  buf.writeInt32LE(size, 4);
  buf.writeInt32LE(size * 2, 8); // XOR and AND planes stacked, per the format
  buf.writeUInt16LE(1, 12); // planes
  buf.writeUInt16LE(32, 14); // bits per pixel
  buf.writeUInt32LE(0, 16); // BI_RGB
  buf.writeUInt32LE(xor + and, 20);
  for (let y = 0; y < size; y++) {
    const src = (size - 1 - y) * size * 3; // rows run bottom-up
    for (let x = 0; x < size; x++) {
      const o = 40 + (y * size + x) * 4;
      buf[o] = px[src + x * 3 + 2]; // B
      buf[o + 1] = px[src + x * 3 + 1]; // G
      buf[o + 2] = px[src + x * 3]; // R
      buf[o + 3] = 0xff; // opaque edge to edge
    }
  }
  // The AND mask stays zero: alpha lives in the BGRA above.
  return buf;
}

function ico(frames) {
  const dir = Buffer.alloc(6 + 16 * frames.length);
  dir.writeUInt16LE(0, 0); // reserved
  dir.writeUInt16LE(1, 2); // type: icon
  dir.writeUInt16LE(frames.length, 4);
  const blobs = [];
  let offset = dir.length;
  frames.forEach(({ size, px }, i) => {
    const blob = dib(size, px);
    const e = 6 + i * 16;
    dir.writeUInt8(size, e); // 0 would mean 256
    dir.writeUInt8(size, e + 1);
    dir.writeUInt8(0, e + 2); // palette entries
    dir.writeUInt8(0, e + 3); // reserved
    dir.writeUInt16LE(1, e + 4);
    dir.writeUInt16LE(32, e + 6);
    dir.writeUInt32LE(blob.length, e + 8);
    dir.writeUInt32LE(offset, e + 12);
    offset += blob.length;
    blobs.push(blob);
  });
  return Buffer.concat([dir, ...blobs]);
}

/* ── apple-icon.png ──────────────────────────────────────────────────────── */

const CRC = Int32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (buf) => {
  let c = -1;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, "ascii");
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, tail]);
}

/** Truecolour 8-bit PNG. Every scanline uses filter 0: the art is flat enough
 *  that a smarter filter saves nothing worth the code. */
function png(size, px) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colour type: truecolour
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0; // filter: none
    Buffer.from(px.buffer, y * size * 3, size * 3).copy(
      raw,
      y * (size * 3 + 1) + 1,
    );
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ── icon.svg ────────────────────────────────────────────────────────────── */

/** The same construction as Motif.tsx's daisy: rotated ellipses, not a path. */
function svg(g) {
  const petals = Array.from(
    { length: PETALS },
    (_, i) =>
      `    <ellipse cx="50" cy="${g.cy}" rx="${g.rx}" ry="${g.ry}" ` +
      `transform="rotate(${(i * 360) / PETALS} 50 50)"/>`,
  ).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <!-- Generated by scripts/make-icons.mjs — edit the script, not this file. -->
  <rect width="100" height="100" fill="${hex(MOSS)}"/>
  <g fill="${hex(SAND)}">
${petals}
  </g>
  <circle cx="50" cy="50" r="${g.eye}" fill="${hex(MARIGOLD)}"/>
</svg>
`;
}

/* ── write ───────────────────────────────────────────────────────────────── */

const ICO_SIZES = [16, 32, 48]; // tab · retina tab and taskbar · bookmark lists
const ICON = 96; // 2× Google's 48px floor, and what it rescales for the SERP
const APPLE = 180; // what iOS asks for on current devices

// In head order: Next sorts these lexically, so icon.png precedes icon.svg.
const written = [
  ["favicon.ico", ico(ICO_SIZES.map((size) => ({ size, px: render(size, TAB) })))],
  ["icon.png", png(ICON, render(ICON, TAB))],
  ["icon.svg", Buffer.from(svg(TAB), "utf8")],
  ["apple-icon.png", png(APPLE, render(APPLE, APP))],
];

for (const [name, data] of written) {
  const out = join(APP_DIR, name);
  writeFileSync(out, data);
  console.log(`${relative(ROOT, out).padEnd(22)} ${String(data.length).padStart(6)} bytes`);
}
