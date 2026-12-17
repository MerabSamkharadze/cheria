import type { Metadata } from "next";
import { CategoryTile } from "@/components/collection/CategoryTile";
import { Breadcrumb, HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { facetListSchema } from "@/lib/schema";
import { countByCollection, getCollections } from "@/content/source";

export const metadata: Metadata = {
  title: "კოლექციები",
  description:
    "მოტივების მიხედვით — ვარსკვლავი, მზესუმზირა, გვირილა, გული, ფიფქი და გრანი-კვადრატი. ერთი მოტივი, ყველა ნივთზე.",
  alternates: { canonical: "/collections" },
};

/**
 * A directory, not a product listing. Keeping it lean is what makes the two
 * axes legible: /shop answers "what is it", /collections answers "which one".
 */
export default function CollectionsPage() {
  const counts = countByCollection();
  const groups = [
    { caps: "ᲛᲝᲢᲘᲕᲔᲑᲘ", items: getCollections("motif") },
    { caps: "ᲡᲔᲖᲝᲜᲘ ᲓᲐ ᲨᲔᲠᲩᲔᲕᲐ", items: [...getCollections("season"), ...getCollections("edit")] },
  ];

  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb
            items={[HOME_CRUMB, { label: "ᲙᲝᲚᲔᲥᲪᲘᲔᲑᲘ", name: "კოლექციები" }]}
            className="mb-5"
          />
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            კოლექციები
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">
            ერთი მოტივი რამდენიმე ნივთზე მეორდება — ვარსკვლავი ბალაკლავაზეც არის და
            ხელთათმანზეც. კოლექცია სწორედ ამ კავშირს აჩვენებს.
          </p>
        </div>
      </section>

      <div className="page-shell py-[clamp(36px,5vw,72px)]">
        {groups.map((g, i) => (
          <section key={g.caps} className={i > 0 ? "reveal mt-[clamp(44px,6vw,88px)]" : undefined}>
            <h2 className="text-bark-45 font-display mb-5 text-[11.5px] tracking-[0.15em]">
              {g.caps}
            </h2>
            <div className="grid grid-cols-2 gap-[clamp(10px,1.4vw,18px)] md:grid-cols-4">
              {g.items.map((c) => (
                <CategoryTile
                  key={c.id}
                  item={c}
                  href={`/collections/${c.slug}`}
                  count={counts[c.id]}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* A directory lists its facets, not its pieces — the two axes stay
          distinct here the same way they do in the nav. */}
      <JsonLd
        data={facetListSchema(
          "/collections",
          "კოლექციები და მოტივები",
          groups.flatMap((g) => g.items),
          "/collections",
        )}
      />
    </main>
  );
}
