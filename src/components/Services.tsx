import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-brand py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            In the shop
          </p>
          <h2 className="mt-3 font-display text-4xl">More than a grocery stop</h2>
          <p className="mt-4 text-lg leading-8 text-white/85">
            Use Usave for the everyday shop and the quick food stop that is
            easier when it is close to home.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {store.services.map((service, index) => (
            <Reveal key={service.name} delay={index * 80}>
              <article className="h-full rounded-3xl border border-white/15 bg-brand-dark/40 p-6 transition hover:bg-brand-dark/60">
                <h3 className="font-display text-2xl">{service.name}</h3>
                <p className="mt-2 leading-7 text-white/85">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
