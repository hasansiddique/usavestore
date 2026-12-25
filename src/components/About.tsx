import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-paper py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-line">
            <Image
              src="/images/about-counter.jpg"
              alt="Warm shop counter with grocery bags ready for a neighbourhood visit"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="film-grain" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              About the shop
            </p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
              A local store for everyday life
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-5 space-y-5 text-lg leading-8 text-muted">
            <p>
              {store.legalName} is built around the neighbourhood in East Kilbride.
              Whether you need milk on the way home, a cold drink after work, or
              food to go before the day starts, the shop is set up for a quick and
              easy visit.
            </p>
            <p>
              The shelves cover grocery, dairy, snacks, food to go, chilled drinks,
              and alcohol, plus the household bits that run out midweek. Call in,
              pick up what you need, and get back to your day.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
