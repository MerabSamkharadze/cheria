import { cn } from "@/lib/cn";

export type MotifId = "star" | "sunflower" | "daisy" | "heart" | "snowflake";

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
};

/**
 * The recurring crochet motifs — star, sunflower, daisy, heart, snowflake.
 * Brand assets, so they are hand-drawn here rather than pulled from an
 * icon set; Lucide covers interface icons only.
 */
export function Motif({
  id,
  className,
  style,
  size = 40,
}: {
  id: MotifId;
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      style={style}
      className={cn("drop-shadow-[0_1px_0_rgb(0_0_0/0.25)]", className)}
    >
      {PATHS[id]}
    </svg>
  );
}
