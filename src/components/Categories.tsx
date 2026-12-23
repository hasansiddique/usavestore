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
          <h2 className="mt-3 font-display text-4xl text-ink">
            What you will find on the shelves
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            The range follows the shop front: grocery, milk and dairy, snacks,
            and food to go, plus drinks and household essentials.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {store.categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 70}>
              <article className="card-lift h-full rounded-3xl border border-line bg-paper p-6 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl text-ink">
                  {category.name}
                </h3>
                <p className="mt-2 leading-7 text-muted">{category.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
