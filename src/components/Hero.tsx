import Image from "next/image";
import { OpenBadge } from "@/components/OpenBadge";
import { store } from "@/data/store";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[88vh] overflow-hidden">
      <Image
        src="/images/hero-store.jpg"
        alt="Warm evening light inside a neighbourhood convenience store"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="ken-burns object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,6,6,0.88)_0%,rgba(10,6,6,0.62)_48%,rgba(10,6,6,0.28)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,6,6,0.35)_0%,transparent_30%,rgba(10,6,6,0.78)_100%)]" />
      <div className="film-grain" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl items-end px-5 py-16 lg:items-center lg:py-24">
        <div className="hero-copy max-w-2xl">
          <OpenBadge />
          <h1 className="mt-5 font-display text-4xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {store.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
            {store.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#visit"
              className="btn-lift rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep"
            >
              Visit Usave
            </a>
            <a
              href="#shop"
              className="btn-lift rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:border-brand"
            >
              See the range
            </a>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {store.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-md"
              >
                <dt className="font-semibold text-brand">{item.label}</dt>
                <dd className="mt-1 text-sm text-white/75">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
