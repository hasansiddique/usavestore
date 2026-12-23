import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-paper py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            About the shop
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink">
            A local store for everyday life
          </h2>
        </Reveal>
        <Reveal delay={120} className="space-y-5 text-lg leading-8 text-muted">
          <p>
            {store.legalName} is built around the neighbourhood in East Kilbride.
            Whether you need milk on the way home, a cold drink after work, or
            food to go before the day starts, the shop is set up for a quick and
            easy visit.
          </p>
          <p>
            The windows are laid out the way regulars shop: grocery, milk and
            dairy, snacks, and food to go. Call in, pick up what you need, and
            get back to your day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
