import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[linear-gradient(180deg,#2a100e_0%,#1a0c0b_100%)] py-20 text-white"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            In the shop
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">More than a grocery stop</h2>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Use Usave for the everyday shop, the quick food stop, and the evening
            drinks run that is easier when it is close to home.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {store.services.map((service, index) => (
            <Reveal key={service.name} delay={index * 80}>
              <article className="h-full rounded-3xl border border-brand/25 bg-black/25 p-6 transition hover:border-brand/50 hover:bg-black/40">
                <h3 className="font-display text-2xl">{service.name}</h3>
                <p className="mt-2 leading-7 text-white/75">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
