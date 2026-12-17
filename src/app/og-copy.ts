/**
 * The only words on the share card — and the only reason
 * `public/og/og-*.ttf` contain the glyphs they do.
 *
 * Those files are Google's subsets of Noto Sans Georgian, cut with `&text=`
 * to exactly these characters, because Satori cannot read the woff2 fonts
 * this site actually ships (see `opengraph-image.tsx`). A letter added here
 * that is not in the subset renders as nothing at all — and nobody looks at
 * an OG image until a link is already in somebody's DM.
 *
 * So: change a word here, then run `pnpm og`. The script reads this file.
 */
export const OG_WORDMARK = "ᲩᲔᲠᲘᲐ";
export const OG_LINE = "ყველაფერს ხელით ვქსოვთ, აქვე თბილისში";
