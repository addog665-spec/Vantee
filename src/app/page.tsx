import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { ScrollFade } from "@/components/scroll-fade";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grain float-panel relative mt-3 flex min-h-[calc(100svh-1.5rem)] items-end bg-[#090909]">
        <Image
          src="/images/official/hero/hero-main.jpg"
          alt="VÄNTÉ launch campaign at the red mailboxes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/30" />
        <div className="relative w-full px-3 pb-3 pt-32 sm:px-5 sm:pb-5">
          <div className="glass-deep max-w-2xl rounded-[26px] px-6 py-8 sm:px-10 sm:py-10">
          <p className="eyebrow">Chapter 01 / 2026</p>
          <h1 className="display mt-4 max-w-[12ch] text-[clamp(3.2rem,8vw,7.5rem)] text-bone">Wear Your Advantage.</h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/collections" className="btn btn-solid">
              Shop the collection <ArrowIcon />
            </Link>
            <Link href="/story" className="link-line">Discover the story</Link>
          </div>
          </div>
        </div>
      </section>

      {/* Point of view */}
      <ScrollFade className="on-light float-panel my-3 bg-bone text-ink">
        <div className="page-frame page-section grid gap-10 md:grid-cols-[1fr_minmax(0,22rem)] md:items-end">
          <div>
            <p className="eyebrow">More than fashion</p>
            <p className="display mt-8 max-w-[18ch] text-[clamp(2.6rem,6vw,5.75rem)] leading-[1.02]">
              The art of turning adversity into advantage.
            </p>
          </div>
          <div>
            <p className="text-[0.95rem] leading-7 text-ink/70">
              VÄNTÉ exists for those who refuse to be defined by where they started. Every collection is a reminder that challenges are not the end of the story — they are often the beginning.
            </p>
            <Link href="/story" className="link-line mt-6 inline-block">Read our story</Link>
          </div>
        </div>
      </ScrollFade>

      {/* Newsletter */}
      <section className="py-20">
        <div className="page-frame flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The list</p>
            <h2 className="display mt-4 max-w-xl text-[clamp(2.6rem,5.5vw,5.5rem)]">First to the next drop.</h2>
            <p className="mt-4 max-w-sm text-sm text-bone/60">Early access to every drop, before anyone else. Only when it matters.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
