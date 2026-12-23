import { Logo } from "@/components/Logo";
import { store } from "@/data/store";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pt-10 pb-28 text-white md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between">
        <Logo tone="dark" />
        <div className="text-sm text-white/70">
          <p>
            {store.address.line1}, {store.address.line2} {store.address.postcode}
          </p>
          <p className="mt-1">
            <a className="hover:text-white" href={store.phoneHref}>
              {store.phone}
            </a>
            {" · "}
            <a
              className="hover:text-white"
              href={store.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
