import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HOME_CRUMB, SHOP_CRUMB } from "@/components/layout/Breadcrumb";
import { CollectionHero } from "@/components/collection/CollectionHero";
import { EmptyCategory } from "@/components/collection/EmptyCategory";
import { DefaultResults, FilteredResults } from "@/components/collection/FilteredResults";
import { getCategories, getCategory, getProductsByCategory } from "@/content/source";
import { JsonLd } from "@/components/seo/JsonLd";
import { itemListSchema } from "@/lib/schema";

/**
 * No `export const instant = false` here, deliberately — see the PDP for the
 * precedent that should NOT be copied. generateStaticParams supplies
 * build-time values, which is what makes the top-level `await params` legal
 * for prerendering; `loading.tsx` supplies the boundary that keeps
 * category→category client navigation valid. Opting out of the instant shell
 * would also disable static-shell validation for everything below.
 */
const FACETS = ["avail", "color", "motif"] as const;

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

/**
 * `searchTitle` rather than `name`: the h1 says „ჩანთები" to someone already
 * here, the title says „ხელით ნაქსოვი ჩანთები" to someone typing it into
 * Google. See the field's note in content/types.ts.
 */
export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return {
    title: category.searchTitle ?? category.name,
    description: category.intro,
    alternates: { canonical: `/shop/${category.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/shop/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  // Must run before the response begins, or the 404 degrades into a 200 with
  // a noindex meta. That is why the lookup is not inside a Suspense boundary.
  if (!category) notFound();

  const products = getProductsByCategory(category.id);

  return (
    <main>
      <CollectionHero
        item={category}
        eyebrow="ᲛᲐᲦᲐᲖᲘᲐ"
        breadcrumb={[
          HOME_CRUMB,
          SHOP_CRUMB,
          { label: category.nameCaps, name: category.name },
        ]}
        count={products.length}
      />
      {products.length === 0 ? (
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <EmptyCategory />
        </div>
      ) : (
        // searchParams is read only inside this boundary, so the hero and the
        // default grid stay in the static shell even on a filtered URL.
        <Suspense fallback={<DefaultResults products={products} facetKeys={FACETS} />}>
          <FilteredResults products={products} searchParams={searchParams} facetKeys={FACETS} />
        </Suspense>
      )}
      {products.length > 0 ? (
        <JsonLd
          data={itemListSchema({
            path: `/shop/${category.slug}`,
            name: category.searchTitle ?? category.name,
            description: category.intro,
            items: products.map((p) => ({ slug: p.slug, name: p.name })),
          })}
        />
      ) : null}
    </main>
  );
}
