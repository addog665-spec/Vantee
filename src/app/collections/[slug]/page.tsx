import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { collections, getCollection, productsIn } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  if (!collection) return {};
  return { title: collection.name, description: collection.tagline, alternates: { canonical: `/collections/${collection.slug}` } };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const collection = getCollection((await params).slug);
  if (!collection) notFound();
  const items = productsIn(collection.slug);

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="page-frame">
        <Link href="/collections" className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-bone/60 hover:text-bone">
          ← All drops
        </Link>
        <h1 className="display mb-10 mt-4 text-[clamp(2.6rem,6vw,4.5rem)]">{collection.name}</h1>
        {items.length ? (
          <ProductGrid products={items} />
        ) : (
          <div className="glass rounded-[26px] py-16 text-center">
            <p className="font-serif text-3xl">This drop opens soon.</p>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-bone/60">
              Join the list on the homepage to hear first, or explore the drops available now.
            </p>
            <Link href="/collections" className="btn mt-8">See all drops</Link>
          </div>
        )}
      </div>
    </section>
  );
}
