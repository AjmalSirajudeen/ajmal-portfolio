"use client";

import { useEffect, useId, useState } from "react";
import { site } from "@/content/site";

type NavId = (typeof site.nav)[number]["id"];

export function SiteNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<NavId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const hero = document.getElementById("hero");
    const sections = site.nav
      .map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }))
      .filter((s): s is { id: NavId; el: HTMLElement } => s.el != null);

    const showNav = () => {
      if (!hero) {
        setVisible(window.scrollY > 80);
        return;
      }
      const heroBottom = hero.getBoundingClientRect().bottom;
      setVisible(heroBottom < 64);
    };

    const syncActive = () => {
      const mid = window.innerHeight * 0.35;
      let next: NavId | null = null;

      for (const section of sections) {
        if (section.el.getBoundingClientRect().top <= mid) {
          next = section.id;
        }
      }

      setActive(next);
    };

    const onScroll = () => {
      showNav();
      syncActive();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!visible) setMenuOpen(false);
  }, [visible]);

  const linkClass = (isActive: boolean) =>
    `block px-3 py-2 text-[0.85rem] font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist ${
      isActive ? "text-paper" : "text-mist/60 hover:text-mist"
    }`;

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <div className="border-b border-mist/10 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#hero"
            className="font-display text-[1.05rem] tracking-tight text-mist transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
            onClick={() => setMenuOpen(false)}
          >
            {site.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex lg:gap-2">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={linkClass(isActive)}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-mist transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden>
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          id={menuId}
          className={`border-t border-mist/10 md:hidden ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-8">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={linkClass(isActive)}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
