import { cn } from "@/lib/cn";

/**
 * The brand mark: the six-petal daisy from src/components/texture/Motif.tsx —
 * one of the crochet motifs the brand actually makes.
 *
 * Deliberately the same flower as the app icons (src/app/icon.svg,
 * favicon.ico, apple-icon.png, all written by scripts/make-icons.mjs), so the
 * tab, the home screen and the header read as one brand instead of three
 * symbols. The icons invert it — sand petals on a full-bleed moss tile —
 * because a sand tile disappears into a light browser tab strip. Here the
 * header is already a pale moss tint, so the petals carry the moss and no tile is needed:
 * a 28px dark square beside the wordmark reads as a missing image.
 *
 * It replaces a hand-drawn yarn-ball-and-hook, which scripts/make-icons.mjs
 * had already rejected for the icons — at small sizes the hook degrades into a
 * tick and the ball into a plain disc. Don't bring it back without looking at
 * a 16px render.
 *
 * Geometry is Motif.tsx's own numbers, not a copy with drift: six ellipses at
 * cy 24 / rx 10 / ry 16 put the tips at 8 of 100, so the flower fills its box
 * with a hair of margin. Marigold eye per DESIGN.md's interface palette —
 * yarn colour is product data and never paints the interface.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <g className="fill-moss">
        {Array.from({ length: 6 }, (_, i) => (
          <ellipse key={i} cx="50" cy="24" rx="10" ry="16" transform={`rotate(${i * 60} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="11" className="fill-marigold" />
    </svg>
  );
}

/**
 * The wordmark that sits beside the daisy — in the header and, through
 * Radix's `asChild`, as the drawer's title, so the two lockups cannot drift.
 *
 * Short form on purpose: she says „ჩერიაზე", and the profile name is „ჩერია ✨".
 * The full „ჩერია ფოტინე" is reserved for the slots that are a credit rather
 * than a greeting — the footer copyright line, `title.template`,
 * `openGraph.siteName`. See VOICE.md; do not "complete" it here.
 *
 * Set as Mtavruli in the display face so it reads as a logotype rather than
 * as the first word of the nav. Written literally (`ᲩᲔᲠᲘᲐ`) because Unicode
 * has no uppercase mapping for Mkhedruli — DESIGN.md — and it must stay in
 * `--font-display`: FiraGO has zero Mtavruli glyphs, so anything else is a
 * silent fallback. 75% width rather than the hero's 62.5%: five letters at
 * 21px want to be read, not to span a column.
 */
export function Wordmark({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "font-display text-bark text-[21px] leading-none font-extrabold tracking-[0.06em] [font-stretch:75%]",
        className,
      )}
      {...props}
    >
      ᲩᲔᲠᲘᲐ
    </span>
  );
}
