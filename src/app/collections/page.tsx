import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LoopVideo } from "@/components/loop-video";
import { PlainHeader } from "@/components/page-hero";
import { collections, productsIn } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description: "Every VÄNTÉ drop, newest first: Signature, Advantage Club, Bloom and Chapter 01.",
  alternates: { canonical: "/collections" },
};

// Newest first, as listed in the catalog; collections with nothing to buy yet stay off this page.
const drops = collections
  .map((c) => ({ ...c, pieces: productsIn(c.slug) }))
  .filter((c) => c.pieces.length > 0);

export default function CollectionsPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="page-frame">
        <PlainHeader eyebrow="The drops" title="Newest first." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {drops.map((d, i) => {
            const latest = i === 0;
            const label = d.pieces.some((p) => p.preorder) ? "Pre-order" : d.drop ? (latest ? "Latest drop" : "Drop") : "The first collection";
            return (
              <Link
                key={d.slug}
                href={`/collections/${d.slug}`}
                className={`group relative block overflow-hidden rounded-[32px] bg-graphite shadow-[0_14px_38px_rgb(0_0_0/0.45)] ${latest ? "aspect-[4/5] md:col-span-3 md:aspect-[21/9]" : "aspect-[4/5]"}`}
              >
                {d.video ? (
                  <LoopVideo src={d.video.src} poster={d.video.poster} label={d.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    priority={i < 2}
                    sizes={latest ? "100vw" : "(min-width: 768px) 32vw, 100vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                )}
                <div className="glass-deep absolute inset-x-3 bottom-3 rounded-[24px] p-5 sm:max-w-md sm:p-6">
                  <p className="eyebrow">{label}</p>
                  <h2 className="mt-2 font-serif text-4xl text-bone sm:text-5xl">{d.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-bone/75">{d.tagline}</p>
                  <p className="mt-4 flex items-center gap-4">
                    <span className="link-line">Shop the drop</span>
                    <span className="text-xs text-bone/55">{d.pieces.length} {d.pieces.length === 1 ? "piece" : "pieces"}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
