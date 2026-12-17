/**
 * Instagram's glyph, drawn on lucide's grid.
 *
 * Not an import: lucide 1.x carries no brand icons at all — the whole set was
 * dropped upstream, so `instagram` has nothing to import from. This is lucide's
 * own retired geometry, kept at viewBox 24 / stroke 2 / round so the mark sits
 * at exactly the weight of the ArrowUpRight beside it.
 *
 * Inline SVG rather than lucide's `<Icon iconNode>` escape hatch, which is
 * `"use client"` — both call sites (header and footer) are in the root layout
 * and have no reason to ship JS on every page for a static shape. Same call as
 * BrandMark.tsx.
 */
export function InstagramGlyph({
  size = 16,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
