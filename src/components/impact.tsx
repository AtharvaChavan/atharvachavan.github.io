"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";
import { caseStudies } from "@/content/impact";
import { Section } from "./section";

const CaseDrawer = dynamic(() => import("./case-drawer").then((mod) => mod.CaseDrawer), { ssr: false });

const CHANGE = "case-change";
const PREFIX = "#case-";

function subscribe(onChange: () => void) {
  const events = ["popstate", "hashchange", CHANGE];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}

/** The open case study lives in the address, so each one can be linked and Back closes it. */
function useOpenCase() {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  return caseStudies.find((study) => hash === PREFIX + study.slug) ?? null;
}

function closeCase() {
  history.replaceState(null, "", "#impact");
  window.dispatchEvent(new Event(CHANGE));
}

export function Impact() {
  const open = useOpenCase();
  const [requested, setRequested] = useState(false);
  if (open && !requested) setRequested(true);

  return (
    <Section id="impact" index="01" label="Impact" title="Four results, and how they happened.">
      <ul className="mt-16 border-b border-line md:mt-24">
        {caseStudies.map((study, index) => (
          <li key={study.slug} className="border-t border-line">
            <a
              id={`row-${study.slug}`}
              href={PREFIX + study.slug}
              aria-haspopup="dialog"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                event.stopPropagation();
                history.pushState(null, "", PREFIX + study.slug);
                window.dispatchEvent(new Event(CHANGE));
              }}
              className="group grid gap-x-6 gap-y-2 py-8 transition-colors duration-140 hover:bg-surface md:grid-cols-12 md:items-baseline"
            >
              <span className="label text-ink-2 md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight tracking-[-0.01em] md:col-span-6">
                {study.title}
              </span>
              <span className="text-sm text-ink-2 md:col-span-2">{study.employer}</span>
              <span className="flex items-baseline justify-between gap-4 md:col-span-3">
                <span className="text-sm text-ink-2">
                  <span className="mr-2 font-mono text-lg text-ink tabular-nums">{study.figure}</span>
                  {study.figureLabel}
                </span>
                <span
                  aria-hidden
                  className="text-ink-2 transition-transform duration-240 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {requested ? <CaseDrawer study={open} onClose={closeCase} /> : null}
    </Section>
  );
}
