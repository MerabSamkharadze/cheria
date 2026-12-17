import Link from "next/link";

/**
 * One line of a magazine contents page: number, name, a rule that eats
 * whatever space is left, count.
 *
 * The rule is a bare <span> with `index-rule` (flex:1 + a border-top) rather
 * than a dotted leader or a background gradient — it lands on the same pixel
 * whatever the label's width, and it inherits the hairline colour every other
 * divider on the site already uses.
 *
 * Names arrive as Mtavruli (`nameCaps`), which FiraGO cannot render at all —
 * hence `font-display` with an explicit `font-stretch`. See DESIGN.md.
 */
export function IndexRow({
  href,
  index,
  name,
  count,
}: {
  href: string;
  index: string;
  name: string;
  count: number;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group hover:text-moss-deep flex items-baseline gap-4 py-3.5 transition-colors"
      >
        <span className="font-display text-bark-45 w-7 shrink-0 text-[12px] tabular-nums [font-stretch:62.5%]">
          {index}
        </span>
        <span className="font-display shrink-0 text-[clamp(17px,2.4vw,26px)] leading-none [font-stretch:62.5%]">
          {name}
        </span>
        <span className="index-rule group-hover:border-moss-deep transition-colors" />
        <span className="text-bark-45 shrink-0 text-[12.5px] tabular-nums">{count}</span>
      </Link>
    </li>
  );
}
