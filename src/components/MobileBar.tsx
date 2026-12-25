import { store } from "@/data/store";

export function MobileBar() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.mapsQuery)}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-night/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3">
        <a
          href={store.phoneHref}
          className="rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Call
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 bg-paper px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Directions
        </a>
      </div>
    </div>
  );
}
