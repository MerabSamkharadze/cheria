import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COLLECTIONS_CRUMB, HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { CollectionHero } from "@/components/collection/CollectionHero";
import { EmptyCategory } from "@/components/collection/EmptyCategory";
import { DefaultResults, FilteredResults } from "@/components/collection/FilteredResults";
import { getCollection, getCollectionProducts, getCollections } from "@/content/source";
import { JsonLd } from "@/components/seo/JsonLd";
import { itemListSchema } from "@/lib/schema";

const FACETS = ["avail", "color", "cat"] as const;

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  if (!collection) return {};
  return {
    title: collection.searchTitle ?? collection.name,
    description: collection.intro,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({ params, searchParams }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const products = getCollectionProducts(collection.id);

  return (
    <main>
      <CollectionHero
        item={collection}
        eyebrow={collection.kind === "motif" ? "ᲛᲝᲢᲘᲕᲘ" : "ᲙᲝᲚᲔᲥᲪᲘᲐ"}
        breadcrumb={[
          HOME_CRUMB,
          COLLECTIONS_CRUMB,
          { label: collection.nameCaps, name: collection.name },
        ]}
        count={products.length}
      />
      {products.length === 0 ? (
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <EmptyCategory />
        </div>
      ) : (
        <Suspense fallback={<DefaultResults products={products} facetKeys={FACETS} />}>
          <FilteredResults products={products} searchParams={searchParams} facetKeys={FACETS} />
        </Suspense>
      )}
      {products.length > 0 ? (
        <JsonLd
          data={itemListSchema({
            path: `/collections/${collection.slug}`,
            name: collection.searchTitle ?? collection.name,
            description: collection.intro,
            items: products.map((p) => ({ slug: p.slug, name: p.name })),
          })}
        />
      ) : null}
    </main>
  );
}
