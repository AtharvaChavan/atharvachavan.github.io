"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { setCommandMenuOpen } from "@/lib/command-menu-store";
import { sections, site, type SectionId } from "@/lib/site";

const noSubscription = () => () => {};

function useShortcutLabel() {
  return useSyncExternalStore(
    noSubscription,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );
}

function useScrolled() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      return () => window.removeEventListener("scroll", onChange);
    },
    () => window.scrollY > 80,
    () => false,
  );
}

function useCurrentSection(pathname: string) {
  const [current, setCurrent] = useState<SectionId | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setCurrent(sections.find((section) => visible.has(section.id))?.id ?? null);
      },
      // A section is current while it crosses a line 40% down the screen.
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => {
      observer.disconnect();
      setCurrent(null);
    };
  }, [pathname]);

  return current;
}

export function Navigation() {
  const shortcut = useShortcutLabel();
  const scrolled = useScrolled();
  const current = useCurrentSection(usePathname());

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-colors duration-240 ${
        scrolled ? "border-line bg-bg" : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="page-margin flex h-16 items-center justify-between">
        <Link href="/" className="group flex min-h-11 items-center whitespace-nowrap font-display text-xl tracking-[-0.01em]">
          <span className="text-2xl leading-none">{site.initials}</span>
          <span aria-hidden className="mx-3 h-5 w-px bg-line-strong" />
          <span className="text-ink-2 transition-colors duration-140 group-hover:text-ink">{site.name}</span>
        </Link>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {sections.map((section) => (
              <li key={section.id} className="relative">
                <Link
                  href={`/#${section.id}`}
                  aria-current={current === section.id ? "location" : undefined}
                  className={`flex min-h-11 items-center text-sm transition-colors duration-140 hover:text-ink ${
                    current === section.id ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {section.label}
                </Link>
                {current === section.id ? (
                  <m.span
                    layoutId="nav-marker"
                    aria-hidden
                    className="absolute inset-x-0 bottom-1.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                  />
                ) : null}
              </li>
            ))}
          </ul>

          <m.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setCommandMenuOpen(true)}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            className="flex h-11 items-center rounded-[2px] border border-line-strong px-4 text-ink transition-colors duration-140 hover:bg-raised"
          >
            <span className="text-sm md:sr-only">Menu</span>
            <span aria-hidden className="hidden font-mono text-xs md:inline">
              {shortcut}
            </span>
          </m.button>
        </div>
      </nav>
    </header>
  );
}
