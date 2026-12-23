import Image from "next/image";
import { OpenBadge } from "@/components/OpenBadge";
import { store } from "@/data/store";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(248,41,16,0.16),_transparent_40%),radial-gradient(circle_at_left,_rgba(20,20,20,0.05),_transparent_36%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="hero-copy">
          <OpenBadge />
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-6xl">
            {store.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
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
              href={store.phoneHref}
              className="btn-lift rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
            >
              Call {store.phone}
            </a>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {store.highlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-paper p-4 shadow-sm">
                <dt className="font-semibold text-brand">{item.label}</dt>
                <dd className="mt-1 text-sm text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-media relative">
          <div className="overflow-hidden rounded-[2rem] border-4 border-brand bg-brand p-8 shadow-xl sm:p-10">
            <div className="rounded-[1.5rem] bg-paper px-6 py-10 text-center">
              <Image
                src="/usave-logo.jpg"
                alt="Usave Convenience Store logo"
                width={180}
                height={180}
                className="mx-auto rounded-full border-4 border-white object-cover shadow-md ring-4 ring-brand/20"
                priority
              />
              <p className="mt-6 font-display text-3xl text-ink">
                {store.legalName}
              </p>
              <p className="mt-3 text-muted">
                {store.address.line1}
                <br />
                {store.address.line2}
                <br />
                {store.address.postcode}
              </p>
            </div>
          </div>
          <div className="float-soft absolute -bottom-5 left-5 right-5 rounded-2xl bg-ink px-5 py-4 text-white shadow-lg sm:left-8 sm:right-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Find us
            </p>
            <p className="mt-1 font-display text-xl">Cullen Road, East Kilbride</p>
            <p className="text-sm text-white/75">{store.address.postcode}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
