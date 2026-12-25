import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

export function Categories() {
  return (
    <section id="shop" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            In store
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            What you will find on the shelves
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Grocery, milk and dairy, snacks, food to go, chilled drinks, alcohol,
            and household essentials, all in one neighbourhood shop.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 70}>
              <article className="card-lift h-full overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-ink">{category.name}</h3>
                  <p className="mt-2 leading-7 text-muted">{category.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 rounded-3xl border border-brand/30 bg-brand/10 px-5 py-4 text-sm leading-6 text-ink">
          {store.alcoholNotice}
        </Reveal>
      </div>
    </section>
  );
}
