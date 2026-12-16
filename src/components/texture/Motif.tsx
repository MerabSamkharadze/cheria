import { cn } from "@/lib/cn";

export type MotifId =
  | "star"
  | "sunflower"
  | "daisy"
  | "heart"
  | "snowflake"
  | "granny-square"
  | "starfish"
  | "leaf"
  | "fox"
  | "lily";

const PATHS: Record<MotifId, React.ReactNode> = {
  star: <path d="M50 8 62 36 92 38 69 58 76 88 50 72 24 88 31 58 8 38 38 36Z" />,
  sunflower: (
    <g>
      <circle cx="50" cy="50" r="15" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="50" cy="22" rx="8.5" ry="14" transform={`rotate(${i * 45} 50 50)`} />
      ))}
    </g>
  ),
  daisy: (
    <g>
      <circle cx="50" cy="50" r="11" />
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="50" cy="24" rx="10" ry="16" transform={`rotate(${i * 60} 50 50)`} />
      ))}
    </g>
  ),
  heart: <path d="M50 84C24 66 10 52 10 36A20 20 0 0150 26 20 20 0 0190 36c0 16-14 30-40 48Z" />,
  snowflake: (
    <g stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none">
      <path d="M50 10v80M15 30l70 40M85 30 15 70" />
      <path d="M50 24 40 15M50 24l10-9M50 76l-10 9M50 76l10 9" />
    </g>
  ),
  /* Concentric rounds, which is literally how a granny square is crocheted —
     outward from the centre, one ring of stitches at a time. evenodd turns
     each pair of squares into a ring rather than a filled block. */
  "granny-square": (
    <g fillRule="evenodd">
      <path d="M8 8h84v84H8Zm12 12v60h60V20Z" />
      <path d="M30 30h40v40H30Zm10 10v20h20V40Z" />
      <path d="M45 45h10v10H45Z" />
    </g>
  ),
  /* Fat tapered arms on quadratic curves — deliberately not `star`, which has
     straight sharp legs. Side by side the two read as different motifs. */
  starfish: <path d="M50 8Q59.4 37.1 89.9 37Q65.2 54.9 74.7 84Q50 66 25.3 84Q34.8 54.9 10.1 37Q40.6 37.1 50 8Z" />,
  leaf: <path d="M50 6Q88 42 51 90L51 96H49L49 90Q12 42 50 6Z" />,
  fox: <path d="M16 16 40 34Q50 31 60 34L84 16 80 50Q80 74 50 90Q20 74 20 50Z" />,
  lily: (
    <g>
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d="M50 50Q38 26 50 6Q62 26 50 50Z" transform={`rotate(${i * 72} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="7" />
    </g>
  ),
};

/**
 * The recurring crochet motifs the brand actually makes, taken from the
 * Instagram dossier's motif list. These double as the collection axis:
 * `MotifId` is what `Product.motifIds` holds and what /collections/[slug]
 * resolves against, so adding a motif here is adding a collection.
 * Brand assets, so they are hand-drawn here rather than pulled from an
 * icon set; Lucide covers interface icons only.
 */
export function Motif({
  id,
  className,
  style,
  size = 40,
  shadow = false,
}: {
  id: MotifId;
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
  /**
   * A 1px dark edge that reads as an embossed stitch on a knit ground. Off by
   * default: motifs now also appear small on sand and linen (mega-menu,
   * category tiles), where the same edge reads as a rendering defect.
   */
  shadow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      style={style}
      className={cn(shadow && "drop-shadow-[0_1px_0_rgb(0_0_0/0.25)]", className)}
    >
      {PATHS[id]}
    </svg>
  );
}
