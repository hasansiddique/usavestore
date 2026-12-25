import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-1 text-brand" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">
          {index < rating ? "★" : "☆"}
        </span>
      ))}
    </p>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            Product reviews
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Favourites from the shelves
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            A quick look at the products regulars pick up most often, from chilled
            dairy and food to go through to beer, cider, and wine.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {store.reviews.map((review, index) => (
            <Reveal key={review.product} delay={index * 70}>
              <article className="card-lift flex h-full flex-col rounded-3xl border border-line bg-background p-6">
                <Stars rating={review.rating} />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  {review.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink">{review.product}</h3>
                <p className="mt-3 flex-1 leading-7 text-muted">“{review.quote}”</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
