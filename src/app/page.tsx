import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { countByCategory, getCategories, getProducts, YARNS } from "@/content/source";
import { JsonLd } from "@/components/seo/JsonLd";
import { itemListSchema } from "@/lib/schema";
import { cn } from "@/lib/cn";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { IndexRow } from "@/components/editorial/IndexRow";
import { PastedLoop, type Clip } from "@/components/editorial/PastedLoop";
import { PastedPhoto } from "@/components/editorial/PastedPhoto";
import { KnitSurface } from "@/components/texture/KnitSurface";
import { Motif } from "@/components/texture/Motif";

/**
 * The statement band picks one of these per visit. All three are 4 s, silent,
 * 4:5 and cropped clear of the captions the brand burns into its reels — see
 * CONTENT.md. Rendered at ~340 px, which is roughly their own pixel width on
 * a 2× screen, so none of them is being upscaled.
 */
const BAND_CLIPS: Clip[] = [
  {
    src: "/loops/scarf.mp4",
    poster: "/loops/scarf.jpg",
    label: "მზესუმზირის შარფი და ხელთათმნები მოდელზე",
  },
  {
    src: "/loops/meadow.mp4",
    poster: "/loops/meadow.jpg",
    label: "გრანი-კვადრატების ჟაკეტი, გადაღებული გარეთ",
  },
  {
    src: "/loops/bonnet.mp4",
    poster: "/loops/bonnet.jpg",
    label: "მზესუმზირის კაპიუშონი ახლო ხედიდან",
  },
];

/**
 * Every indexable route declares its own canonical, and none of them does it
 * in the root layout: a canonical set there is inherited by every page that
 * does not override it, so one forgotten override makes 47 pages claim to be
 * the home page. Relative, because `metadataBase` resolves it — which is also
 * what keeps a domain move to the one env var in site.ts.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Two digits, so the index column never changes width. */
const n = (i: number) => String(i + 1).padStart(2, "0");

export default function Home() {
  const categories = getCategories();
  const counts = countByCategory();
  const products = getProducts();
  // Same rule as navigation.ts: a numbered index that ends a line in "0"
  // reads as unfinished, so an empty category waits until it has a piece.
  const listed = categories.filter((c) => counts[c.id] > 0);

  // Derived, never typed out. The one claim this strip used to make that was
  // not checkable — "8–14 hours per piece" — came from an early mock, not
  // from the brand, so it is gone on the same grounds as the prices and the
  // sizes. These three come from the catalogue itself and cannot drift.
  const facts = [
    { value: "100%", label: "ხელნაკეთი" },
    { value: String(Object.keys(YARNS).length), label: "ძაფის ფერი" },
    { value: String(categories.length), label: "კატეგორია" },
  ];

  return (
    <main>
      {/* ── hero ──────────────────────────────────────────────────────
          Editorial split rather than a photo with text laid over it: the
          type column carries the page and the photographs are pasted
          beside it. Everything stays inside the right-hand column's box,
          so no rotated edge can push a horizontal scrollbar onto the
          page. */}
      <section className="paper-grain grain-strong border-rule overflow-x-clip border-b">
        <div className="page-shell grid items-center gap-x-12 gap-y-14 py-[clamp(36px,5.5vw,76px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-bark-45 mb-5 flex items-center gap-3 text-[11.5px] tracking-[0.15em] [font-stretch:62.5%]">
              ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ
              <span className="index-rule max-w-[72px]" />
              2026
            </p>

            {/* "ჩვენი სილამაზეები" is the brand's own pinned caption. It is
                also the only two words on the page that could not have been
                written for any other shop. */}
            <h1 className="max-w-[11ch] text-[clamp(42px,7.4vw,104px)] leading-[0.94] font-extrabold tracking-[-0.035em]">
              ჩვენი სილამაზეები
            </h1>

            <p className="text-bark-70 mt-6 max-w-[42ch] text-[16.5px] leading-relaxed">
              ბალაკლავები, ქუდები, ხელთათმნები. ყველაფერს ხელით ვქსოვთ, აქვე თბილისში —
              და იმ ფერში, რომელიც თქვენ მოგწონთ.
            </p>

            <Link
              href="/shop"
              className="hover-ink bg-bark text-sand mt-8 inline-flex items-center gap-2 px-8 py-4 text-[14.5px] font-medium"
            >
              ნახეთ ყველა <ArrowRight size={16} className="nudge-e" />
            </Link>
          </div>

          <div className="relative pb-[72px]">
            <PastedPhoto
              src="/products/sunflower-set/1.jpg"
              alt="მოდელი მზესუმზირის სამეულში — ქუდი, შარფი და ხელთათმნები"
              sizes="(max-width: 1024px) 92vw, 46vw"
              priority
              className="ml-auto w-[74%]"
              frameClassName="aspect-[4/5]"
            />

            {/* The pasted-on layer. Narrow enough at every width that its
                tilted corner stays inside the gutter, and dropped far enough
                that its caption clears the photograph it overlaps — the
                column reserves that band with `pb`. */}
            <PastedPhoto
              src="/products/star-balaclava/2.jpg"
              alt="ნავთისფერი ბალაკლავა დიდი წითელ-ყვითელი ვარსკვლავით"
              sizes="(max-width: 1024px) 42vw, 21vw"
              tilt
              index="01"
              caption="ვარსკვლავიანი ბალაკლავა"
              className="absolute bottom-0 left-0 w-[42%]"
              frameClassName="aspect-square"
            />

            <Motif
              id="star"
              size={72}
              className="text-marigold absolute top-[4%] left-[2%] -rotate-12 lg:left-[6%]"
            />
          </div>
        </div>
      </section>

      {/* ── facts ─────────────────────────────────────────────────────
          One line in the index's own voice — display numerals, a rule that
          eats the space between — rather than three cells of oversized
          figures over tiny captions, which read as a template's stat strip
          and said the same three things louder. */}
      <div className="reveal border-rule bg-paper border-b">
        <dl className="page-shell flex flex-wrap items-baseline gap-x-6 gap-y-2.5 py-5 sm:gap-x-8 lg:py-6">
          {facts.map((f, i) => {
            const last = i === facts.length - 1;
            return (
              <div key={f.label} className={cn("flex items-baseline gap-4", !last && "sm:flex-1")}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="flex items-baseline gap-2.5 whitespace-nowrap">
                  <span className="font-display text-[clamp(22px,2.6vw,32px)] leading-none font-extrabold tabular-nums [font-stretch:62.5%]">
                    {f.value}
                  </span>
                  <span className="text-bark-45 text-[12.5px]">{f.label}</span>
                </dd>
                {!last ? <span aria-hidden="true" className="index-rule hidden sm:block" /> : null}
              </div>
            );
          })}
        </dl>
      </div>

      {/* ── index ─────────────────────────────────────────────────────
          A magazine contents page. It is also the first real answer to
          "what else do you make?", which is the question a reel leaves
          people with. */}
      <section className="reveal page-shell py-[clamp(44px,6.5vw,88px)]">
        <div className="mb-6 flex items-baseline justify-between gap-6">
          <h2 className="font-display text-[clamp(13px,1.6vw,15px)] tracking-[0.15em] [font-stretch:62.5%]">
            ᲡᲐᲠᲩᲔᲕᲘ
          </h2>
          <Link
            href="/collections"
            className="hover-rule text-bark-45 hover:text-bark text-[13px] transition-colors"
          >
            ყველა კოლექცია →
          </Link>
        </div>

        <ul className="divide-rule-soft border-rule-soft divide-y border-t border-b">
          {listed.map((c, i) => (
            <IndexRow
              key={c.slug}
              href={`/shop/${c.slug}`}
              index={n(i)}
              name={c.nameCaps}
              count={counts[c.id]}
            />
          ))}
        </ul>
      </section>

      {/* ── featured ──────────────────────────────────────────────────
          The grid stays a grid: a collage of product cards would fight
          the comparison people come here to make. The editorial framing
          lives in the heading block instead. */}
      <section className="reveal page-shell pb-[clamp(44px,6.5vw,88px)]">
        <div className="border-rule mb-8 flex items-end justify-between gap-6 border-t pt-7">
          <div>
            <p className="font-display text-bark-45 mb-2.5 text-[11.5px] tracking-[0.15em] [font-stretch:62.5%]">
              ᲐᲮᲚᲐ
            </p>
            <h2 className="text-[clamp(28px,4.2vw,56px)] leading-[0.98] font-extrabold tracking-[-0.03em]">
              რაც ყველაზე მეტად მოგწონთ
            </h2>
          </div>
          <Link
            href="/shop"
            className="hover-rule shrink-0 text-[14px]"
          >
            ყველას ნახვა
          </Link>
        </div>

        <ProductGrid products={products} />
      </section>

      {/* The grid above is the whole catalogue, so the list says so. The
          pieces themselves are described on their own pages — see the
          "summary page" note in schema.ts. */}
      <JsonLd
        data={itemListSchema({
          path: "/",
          name: "ჩერია ფოტინეს კატალოგი",
          items: products.map((p) => ({ slug: p.slug, name: p.name })),
        })}
      />

      {/* ── statement ─────────────────────────────────────────────────
          The knit band, with the grain laid over it on a wrapper —
          `paper-grain` and `knit-surface` both own ::after and cannot
          share an element. */}
      <div className="reveal paper-grain grain-light grain-soft">
        <KnitSurface
          yarn="moss"
          gauge="chunky"
          quiet
          as="section"
          className="py-[clamp(52px,8vw,104px)]"
        >
          <div className="page-shell grid items-center gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)]">
            <div>
              <p className="font-display text-paper/70 mb-4 flex items-center gap-3 text-[11.5px] tracking-[0.15em] [font-stretch:62.5%]">
                ᲩᲕᲔᲜ ᲨᲔᲡᲐᲮᲔᲑ
                <Motif id="daisy" size={18} className="text-marigold" />
              </p>
              <h2 className="text-paper max-w-[16ch] text-[clamp(28px,4.6vw,64px)] leading-[0.98] font-extrabold tracking-[-0.03em]">
                ორი ზუსტად ერთნაირი არ არსებობს
              </h2>
              <p className="text-paper/80 mt-6 max-w-[48ch] text-[15.5px] leading-relaxed">
                საწყობი არ გვაქვს. რასაც შეუკვეთავთ, იმას თავიდან ვქსოვთ, თქვენს ფერში.
                ამიტომაა, რომ ორი ერთნაირი არასდროს გამოდის.
              </p>
              <Link
                href="/about"
                className="hover-rule text-paper/80 hover:text-paper mt-6 inline-flex items-center gap-2 text-[14.5px] transition-colors [--rule-color:var(--color-paper)]"
              >
                ისტორია სრულად <ArrowRight size={15} className="nudge-e" />
              </Link>
            </div>

            {/* Pasted straight onto the knit, tilted the other way from the
                hero's so the two do not read as a repeated device. The
                offset rule behind it reads as light on the dark ground.

                A moving clip rather than a still because the claim above —
                that no two pieces are alike — is about the stitches, and the
                stitches only read as handmade when they move. One of the
                three is chosen in the browser, and nothing at all is fetched
                unless the visitor scrolls this far. */}
            <PastedLoop
              clips={BAND_CLIPS}
              tilt
              className="mx-auto w-[78%] [--paste-color:var(--color-paper)] [--tilt:2deg] lg:w-[74%]"
            />
          </div>
        </KnitSurface>
      </div>
    </main>
  );
}
