import Image from "next/image";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { getProduct } from "@/content/source";
import type { Category, Collection } from "@/content/types";

/**
 * The reference site puts this in a rounded, tinted card. Cheria forbids both
 * rounded corners and shadows, so the same job is done with a full-bleed
 * `linen` band closed by hairlines top and bottom — separation by tone, which
 * is DESIGN.md's prescribed substitute.
 *
 * The eyebrow carries the Mtavruli and the h1 the Mkhedruli, matching the
 * pattern the home page already set (`ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ 2026` over a Mkhedruli
 * headline). Mtavruli must render in --font-display or it falls back silently.
 */
export function CollectionHero({
  item,
  eyebrow,
  breadcrumb,
  count,
}: {
  item: Category | Collection;
  eyebrow: string;
  breadcrumb: { label: string; href?: string }[];
  count: number;
}) {
  const hero = item.heroProduct ? getProduct(item.heroProduct) : undefined;
  const shot = hero?.images[0];

  return (
    <section className="border-rule bg-linen border-y">
      <div className="page-shell grid items-center gap-8 py-[clamp(28px,4vw,56px)] md:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
        <div>
          <Breadcrumb items={breadcrumb} className="mb-5" />
          <p className="text-bark-45 font-display mb-2.5 text-[11.5px] tracking-[0.15em]">
            {eyebrow}
          </p>
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            {item.name}
          </h1>
          <p className="text-bark-70 mt-4 max-w-[52ch] text-[15.5px] leading-relaxed">
            {item.intro}
          </p>
          <p className="text-bark-45 mt-4 text-[13px] tabular-nums">
            {count} ნივთი
          </p>
        </div>

        {shot ? (
          <div className="relative hidden aspect-product w-full overflow-hidden md:block">
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function CollectionHeroSkeleton() {
  return (
    <section className="border-rule bg-linen border-y" aria-hidden="true">
      <div className="page-shell grid items-center gap-8 py-[clamp(28px,4vw,56px)] md:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
        <div className="flex flex-col gap-4">
          <div className="bg-rule-soft h-3 w-48" />
          <div className="bg-rule-soft h-10 w-72 max-w-full" />
          <div className="bg-rule-soft h-3 w-full max-w-[42ch]" />
          <div className="bg-rule-soft h-3 w-2/3 max-w-[32ch]" />
        </div>
        <div className="bg-rule-soft hidden aspect-product w-full md:block" />
      </div>
    </section>
  );
}
