import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * A photograph laid on the page rather than placed in a slot.
 *
 * Two things do the collage work and neither of them paints: `pasted` draws
 * an offset hairline behind the frame (the job a drop shadow would do in a
 * system that allowed shadows — see DESIGN.md), and `tilt` rotates it by a
 * capped custom property so phone width and reduced-motion can flatten it in
 * one place instead of at every call site.
 *
 * `caption` is the editorial index line that sits under the frame: a number
 * and a name, never a sentence.
 */
export function PastedPhoto({
  src,
  alt,
  sizes,
  index,
  caption,
  tilt = false,
  priority = false,
  className,
  frameClassName,
}: {
  src: string;
  alt: string;
  sizes: string;
  index?: string;
  caption?: string;
  tilt?: boolean;
  priority?: boolean;
  className?: string;
  frameClassName?: string;
}) {
  return (
    <figure className={cn(tilt && "tilt", className)}>
      {/* `pasted` wraps the frame alone. On the <figure> it enclosed the
          caption too, so the offset rule drew a tall empty box around the
          text instead of sitting behind the photograph. It cannot go on the
          frame itself either — that clips with `overflow-hidden`. */}
      <div className="pasted">
        <div className={cn("bg-linen relative aspect-product overflow-hidden", frameClassName)}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            {...(priority
              ? ({ preload: true, loading: "eager", fetchPriority: "high" } as const)
              : {})}
            className="object-cover"
          />
        </div>
      </div>

      {index || caption ? (
        <figcaption className="text-bark-70 mt-2.5 flex items-baseline gap-2.5 text-[12.5px]">
          {index ? (
            <span className="font-display text-bark-45 tabular-nums [font-stretch:62.5%]">
              {index}
            </span>
          ) : null}
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
