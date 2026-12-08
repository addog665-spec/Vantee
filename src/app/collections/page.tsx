import type { Metadata } from "next";
import { CollectionTabs } from "@/components/collection-tabs";
import { ProductGrid } from "@/components/product-card";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description: "The VÄNTÉ wardrobe: jerseys, tees, denim, and a weekend bag, from the core collection and each new drop.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <h1 className="sr-only">Collections</h1>
      <section className="pb-24 pt-28 sm:pt-32">
        <div className="page-frame">
          <CollectionTabs active="all" />
          <ProductGrid products={products} />
        </div>
      </section>
    </>
  );
}
