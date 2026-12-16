import { cn } from "@/lib/cn";

/**
 * Rectangular on purpose. DESIGN.md reserves round shapes for colour swatches
 * and filter pills, so a badge that borrowed the reference site's pill form
 * would quietly break the one rule that keeps those two readable as controls.
 */
export function Badge({
  children,
  tone = "sand",
  className,
}: {
  children: React.ReactNode;
  tone?: "sand" | "linen";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-bark-70 px-2.5 py-1 text-[11.5px] font-medium",
        tone === "sand" ? "bg-sand/90" : "bg-linen",
        className,
      )}
    >
      {children}
    </span>
  );
}
