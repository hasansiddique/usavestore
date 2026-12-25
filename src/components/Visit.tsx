"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { Reveal } from "@/components/Reveal";
import { store } from "@/data/store";

function subscribe() {
  return () => {};
}

function getToday() {
  return new Date().getDay();
}

function getServerToday() {
  return -1;
}

export function Visit() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.mapsQuery)}`;
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);

  return (
    <section id="visit" className="scroll-mt-24 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-[2rem] border border-line bg-paper p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              Opening hours
            </p>
            <h2 className="mt-3 font-display text-4xl text-ink">When we are open</h2>
            <p className="mt-4 text-sm leading-6 text-muted">{store.hoursNote}</p>
            <ul className="mt-6 divide-y divide-line">
              {store.hours.map((entry) => {
                const isToday = today === entry.weekday;
                return (
                  <li
                    key={entry.day}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-base ${
                      isToday ? "bg-blush font-semibold text-brand" : ""
                    }`}
                  >
                    <span className={isToday ? "text-brand" : "font-medium text-ink"}>
                      {entry.day}
                      {isToday ? " · Today" : ""}
                    </span>
                    <span className={`whitespace-nowrap ${isToday ? "text-brand" : "text-muted"}`}>
                      {entry.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-night shadow-sm">
            <div className="relative h-52">
              <Image
                src="/images/visit-exterior.jpg"
                alt="A neighbourhood convenience store glowing on a quiet evening street"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
            </div>
            <div className="p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                Find us
              </p>
              <h2 className="mt-3 font-display text-4xl">Visit {store.name}</h2>
              <address className="mt-6 not-italic text-lg leading-8 text-white/90">
                {store.legalName}
                <br />
                {store.address.line1}
                <br />
                {store.address.line2}
                <br />
                {store.address.postcode}
              </address>
              <div className="mt-6 space-y-2 text-white/90">
                <p>
                  Phone:{" "}
                  <a className="underline decoration-brand underline-offset-4" href={store.phoneHref}>
                    {store.phone}
                  </a>
                </p>
                <p className="text-sm leading-6 text-white/70">{store.alcoholNotice}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep"
                >
                  Get directions
                </a>
                <a
                  href={store.phoneHref}
                  className="btn-lift inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-brand"
                >
                  Call the shop
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
