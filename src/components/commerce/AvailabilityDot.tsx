import { cn } from "@/lib/cn";
import type { Availability } from "@/content/types";

/**
 * One source of truth for availability copy.
 *
 * It used to live twice — ProductCard said "მზადდება შეკვეთით" with the lead
 * time appended separately, ProductDetail said "მზადდება შეკვეთით — {leadTime}"
 * and rendered a marigold dot for sold-out items with an `undefined` lead
 * time. Both are fixed here.
 *
 * This matters more than it looks: with prices absent, this line is the only
 * commercial information on a card. PROJECT.md treats made-to-order as a
 * first-class state, not an error state — hence marigold, not grey.
 *
 * Exported, because the claim above was false until it was: the filter facet
 * and the disabled buy button each re-typed these same three words, so a
 * rewrite here changed one of three places. Read them, do not retype them.
 */
export const AVAILABILITY_COPY: Record<
  Availability,
  { dot: string; short: string; long: string }
> = {
  ready: {
    dot: "bg-moss",
    short: "მარაგშია",
    long: "მარაგშია — იგზავნება მეორე დღესვე",
  },
  "made-to-order": {
    dot: "bg-marigold",
    short: "მზადდება შეკვეთით",
    long: "მზადდება შეკვეთით",
  },
  "sold-out": {
    dot: "bg-bark-45",
    short: "დროებით არ არის",
    long: "დროებით არ არის",
  },
};

export function AvailabilityDot({
  availability,
  leadTime,
  variant = "card",
  className,
}: {
  availability: Availability;
  leadTime?: string;
  variant?: "card" | "detail";
  className?: string;
}) {
  const copy = AVAILABILITY_COPY[availability];
  const detail = variant === "detail";
  // A lead time only means something while the piece is still being made.
  const lead = availability === "made-to-order" ? leadTime : undefined;
  // The PDP says the whole thing: "მზადდება შეკვეთით — 7–10 სამუშაო დღე". A
  // card says only the days. The marigold dot already carries "made to
  // order" (DESIGN.md gives it that job), and the full clause wrapped to two
  // lines under every product in the grid — the same eight words eight
  // times over is noise, not information.
  const text = detail ? copy.long + (lead ? ` — ${lead}` : "") : (lead ?? copy.short);

  return (
    <p
      className={cn(
        "flex items-center gap-2",
        detail ? "text-bark-70 text-[13.5px]" : "text-bark-45 text-[12.5px]",
        className,
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", copy.dot)} />
      {text}
    </p>
  );
}
