import localFont from "next/font/local";
import { Noto_Sans_Georgian } from "next/font/google";

/**
 * Body / UI face.
 *
 * FiraGO covers Mkhedruli (48 glyphs) and Latin, but it has NO Mtavruli
 * (U+1C90–1CBA) — so it is never used for display copy set in caps.
 *
 * The npm package `@fontsource/firago` ships the Latin subset only; these
 * files are built from the upstream OFL source (bBoxType/FiraGO) and subset
 * to Georgian + Latin + ₾, 32–33 KB per weight.
 */
export const firago = localFont({
  src: [
    { path: "../../public/fonts/firago-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/firago-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/firago-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-firago",
  display: "swap",
  fallback: ["Noto Sans Georgian", "Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Display face.
 *
 * Noto Sans Georgian is variable on two axes — wght 100–900 AND wdth 62.5–100.
 * The width axis is what gives us a heavy condensed display register in
 * Georgian, and it also carries the 46 Mtavruli capitals. Both are required:
 * without `axes: ["wdth"]` the browser clamps to width 100 and every
 * `font-stretch` declaration silently does nothing.
 */
export const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  // No `weight` here on purpose: next/font only accepts `axes` on a fully
  // variable face, and omitting weight keeps the whole 100–900 range plus
  // the wdth axis we actually came for.
  axes: ["wdth"],
  variable: "--font-noto-geo",
  display: "swap",
});
