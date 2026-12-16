import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { yarnHex, type YarnId } from "@/lib/yarn";

export type Stitch = "stockinette" | "rib" | "seed";

const STITCH_CLASS: Record<Stitch, string> = {
  stockinette: "knit-stockinette",
  rib: "knit-rib",
  seed: "knit-seed",
};

type Props = {
  /** Which yarn colour to paint. Accepts a palette id or a raw hex. */
  yarn: YarnId | (string & {});
  stitch?: Stitch;
  /** Stitch size, not element size. */
  gauge?: "fine" | "regular" | "chunky";
  /** Large surfaces want the texture turned down or it shouts. */
  quiet?: boolean;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * A surface painted as knitted fabric.
 *
 * The stitch geometry is an SVG mask, so the colour is free: swapping
 * `yarn` repaints the same cached tile instead of loading a new image.
 * That is what makes a twelve-colourway catalogue affordable.
 */
export function KnitSurface({
  yarn,
  stitch = "stockinette",
  gauge = "regular",
  quiet = false,
  as: Tag = "div",
  className,
  style,
  children,
}: Props) {
  const hex = yarn.startsWith("#") ? yarn : yarnHex(yarn as YarnId);

  return (
    <Tag
      className={cn(
        "knit-surface",
        STITCH_CLASS[stitch],
        gauge === "fine" && "knit-fine",
        gauge === "chunky" && "knit-chunky",
        quiet && "knit-quiet",
        "overflow-hidden",
        className,
      )}
      style={{ ["--yarn" as string]: hex, ...style }}
    >
      {children}
    </Tag>
  );
}
