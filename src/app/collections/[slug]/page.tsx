import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CollectionHero } from "@/components/collection/CollectionHero";
import { EmptyCategory } from "@/components/collection/EmptyCategory";
import { DefaultResults, FilteredResults } from "@/components/collection/FilteredResults";
import { getCollection, getCollectionProducts, getCollections } from "@/content/source";

const FACETS = ["avail", "color", "cat"] as const;

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">) {
  const collection = getCollection((await params).slug);
  if (!collection) return {};
  return {
    title: `${collection.name} — ჩერია ფოტინე`,
    description: collection.intro,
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
          { label: "ᲛᲗᲐᲕᲐᲠᲘ", href: "/" },
          { label: "ᲙᲝᲚᲔᲥᲪᲘᲔᲑᲘ", href: "/collections" },
          { label: collection.nameCaps },
        ]}
        count={products.length}
      />
      {products.length === 0 ? (
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <EmptyCategory name={collection.name} />
        </div>
      ) : (
        <Suspense fallback={<DefaultResults products={products} facetKeys={FACETS} />}>
          <FilteredResults products={products} searchParams={searchParams} facetKeys={FACETS} />
        </Suspense>
      )}
    </main>
  );
}
