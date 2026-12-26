"use client";

import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { layers } from "@/content/architecture";
import { useReducedMotion } from "@/lib/preferences";
import { scrollToPosition } from "@/lib/scroll";
import { LayerDetail } from "./architecture";

const PLATE_GAP = 84;
const plateY = (index: number) => 410 - index * PLATE_GAP;
const SIGNAL_LENGTH = plateY(0) - plateY(layers.length - 1);

/** Wide screens: the section holds still while scrolling steps through the five layers. */
export function LayerExplorer() {
  const track = useRef<HTMLDivElement>(null);
  const signal = useRef<SVGLineElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = track.current;
    if (reduced || !element) return;
    let cancelled = false;
    let revert = () => {};

    // GSAP loads only when the section is about a screen away.
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.fromTo(
            signal.current,
            { strokeDashoffset: SIGNAL_LENGTH },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
                onUpdate: ({ progress }) =>
                  setActive(Math.min(layers.length - 1, Math.floor(progress * layers.length))),
              },
            },
          );
        });
        revert = () => context.revert();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      revert();
    };
  }, [reduced]);

  function select(index: number) {
    const element = track.current;
    if (!element) return;
    setActive(index);
    const top = element.getBoundingClientRect().top + window.scrollY;
    const range = element.offsetHeight - window.innerHeight;
    scrollToPosition(top + (range * (index + 0.5)) / layers.length);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = layers.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next]?.focus({ preventScroll: true });
    select(next);
  }

  return (
    <div ref={track} className="layer-explorer relative h-[350svh]">
      <div className="sticky top-16 grid h-[calc(100svh-4rem)] grid-cols-12 items-center gap-x-6">
        <svg viewBox="0 0 420 480" aria-hidden className="col-span-5 max-h-[70svh] w-full">
          {layers.map((layer, index) => {
            const y = plateY(index);
            const isActive = index === active;
            return (
              <g key={layer.name}>
                <polygon
                  points={`210,${y - 52} 400,${y} 210,${y + 52} 20,${y}`}
                  className={`stroke-1 transition-[fill,stroke] duration-240 ${
                    isActive ? "fill-raised stroke-ink" : "fill-bg stroke-line-strong"
                  }`}
                />
                <circle cx="210" cy={y} r="3" className={index <= active ? "fill-accent" : "fill-line-strong"} />
              </g>
            );
          })}
          <line
            ref={signal}
            x1="210"
            x2="210"
            y1={plateY(0)}
            y2={plateY(layers.length - 1)}
            strokeDasharray={SIGNAL_LENGTH}
            strokeDashoffset={SIGNAL_LENGTH}
            className="stroke-accent stroke-[1.5]"
          />
        </svg>

        <div className="col-span-6 col-start-7">
          <div role="tablist" aria-label="Layers" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {layers.map((layer, index) => (
              <button
                key={layer.name}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`layer-tab-${index}`}
                aria-selected={index === active}
                aria-controls="layer-panel"
                tabIndex={index === active ? 0 : -1}
                onClick={() => select(index)}
                className={`relative flex h-12 w-full items-center gap-5 border-t border-line text-left transition-colors duration-140 hover:text-ink ${
                  index === active ? "text-ink" : "text-ink-2"
                }`}
              >
                {index === active ? (
                  <m.span
                    layoutId="layer-marker"
                    aria-hidden
                    className="absolute inset-x-0 -top-px h-px bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                  />
                ) : null}
                <span className="font-mono text-xs">{index + 1}</span>
                {layer.name}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id="layer-panel"
            aria-labelledby={`layer-tab-${active}`}
            className="min-h-60 border-t border-line pt-8"
          >
            <LayerDetail layer={layers[active]} />
          </div>
        </div>
      </div>
    </div>
  );
}
