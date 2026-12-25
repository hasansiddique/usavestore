"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { navLinks, store } from "@/data/store";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["top", "about", "shop", "reviews", "services", "visit"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled
          ? "border-line bg-night/90 shadow-md backdrop-blur-md"
          : "border-transparent bg-night/55 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="rounded-full" aria-label={`${store.name} home`}>
          <Logo tone="dark" />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                active === link.href ? "text-brand" : "text-white/75 hover:text-brand"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={store.phoneHref}
            className="btn-lift rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-deep"
          >
            Call the shop
          </a>
        </nav>

        <button
          type="button"
          className="rounded-full border border-brand/40 px-3 py-2 text-sm font-semibold text-brand md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav"
        inert={!open}
        className={`overflow-hidden border-t border-line bg-night transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-base font-semibold text-white hover:bg-blush hover:text-brand"
              onClick={(event) => {
                event.preventDefault();
                setOpen(false);
                window.setTimeout(() => {
                  document.querySelector(link.href)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                  window.history.replaceState(null, "", link.href);
                }, 280);
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={store.phoneHref}
            className="mt-2 rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Call {store.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
