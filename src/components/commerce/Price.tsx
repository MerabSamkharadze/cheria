import { cn } from "@/lib/cn";

/**
 * The single place prices render — and the single place to re-enable them.
 *
 * The brand publishes no price anywhere: not in one of 94 Instagram posts
 * (PROJECT.md open question #1). Everything that used to sit in the catalogue
 * was a market-rate estimate. An invented number is worse than silence here,
 * because the whole site exists to answer "ფასი?" honestly — so when `price`
 * is undefined this renders NOTHING. Not a placeholder, not an em-dash, not a
 * skeleton; the availability line carries the meta on its own.
 *
 * When Cheria supplies real numbers, add `price` back in
 * `src/content/data/products.ts` and this starts rendering. No layout changes.
 */
export function Price({
  price,
  compareAt,
  size = "sm",
  className,
}: {
  price?: number;
  compareAt?: number;
  size?: "sm" | "lg";
  className?: string;
}) {
  if (price === undefined) return null;

  return (
    <p
      className={cn(
        "flex items-baseline gap-2 tabular-nums",
        size === "lg" ? "gap-3" : "text-bark-70 text-sm",
        className,
      )}
    >
      <span className={size === "lg" ? "text-[26px] font-medium" : undefined}>{price} ₾</span>
      {compareAt ? (
        <span className={cn("text-bark-45 line-through", size === "lg" && "text-lg")}>
          {compareAt} ₾
        </span>
      ) : null}
    </p>
  );
}
