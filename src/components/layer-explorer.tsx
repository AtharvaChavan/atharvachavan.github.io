"use client";

import { Plus } from "lucide-react";
import * as m from "motion/react-m";
import { type CSSProperties, useRef, useState } from "react";
import { layers } from "@/content/architecture";
import { useReducedMotion } from "@/lib/preferences";
import { scrollToPosition } from "@/lib/scroll";

const last = layers.length - 1;
const plateY = (index: number) => 410 - index * 84;
const SIGNAL_LENGTH = plateY(0) - plateY(last);

/** Closed until asked for. Opening it lifts the stacked layers apart and runs the signal through them. */
export function LayerExplorer() {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  function toggle() {
    setOpen(!open);
    // Bring the row to the top, so the layers separate in view rather than below the fold.
    if (open || reduced || !trigger.current) return;
    scrollToPosition(trigger.current.getBoundingClientRect().top + window.scrollY - 64);
  }

  return (
    <div className="layers mt-24 border-y border-line md:mt-32" data-open={open}>
      <h3>
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls="fleet-layers"
          onClick={toggle}
          className="group grid w-full grid-cols-[1fr_auto_auto] items-center gap-x-6 gap-y-2 py-8 text-left transition-colors duration-140 hover:bg-surface md:grid-cols-12"
        >
          <span className="label col-span-3 text-ink-2">The same idea in fleet AI</span>
          <span className="font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight tracking-[-0.01em] md:col-span-7">
            Five layers, five questions
          </span>
          <StackIcon />
          <Plus
            aria-hidden
            strokeWidth={1.5}
            className="layers-plus size-5 justify-self-end text-ink-2 group-hover:text-ink"
          />
        </button>
      </h3>

      <div id="fleet-layers" className="layers-panel">
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-x-6 pt-4 md:grid-cols-12">
            <p className="max-w-[58ch] text-lead text-ink-2 md:col-span-9 md:col-start-4">
              A fleet safety system has five layers. Each raises a technical question, and each has someone who needs
              the answer before the contract is signed.
            </p>
          </div>
          <Diagram />
          <List />
        </div>
      </div>
    </div>
  );
}

function StackIcon() {
  return (
    <svg viewBox="0 0 48 40" aria-hidden className="w-12 justify-self-end">
      {layers.map((layer, index) => (
        <polygon
          key={layer.name}
          points="24,13 44,20 24,27 4,20"
          className="layers-icon-plate fill-bg stroke-ink-2 stroke-1"
          style={{ "--step": last / 2 - index } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/** Wide screens: pick a layer to see its question, proof and buyer. */
function Diagram() {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  function onKeyDown(event: React.KeyboardEvent) {
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next]?.focus({ preventScroll: true });
    setActive(next);
  }

  return (
    <div className="layers-diagram grid-cols-12 items-center gap-x-6 py-12">
      <svg viewBox="0 0 420 480" aria-hidden className="col-span-5 max-h-[70svh] w-full overflow-visible">
        {layers.map((layer, index) => {
          const y = plateY(index);
          return (
            <g
              key={layer.name}
              className="layers-plate"
              style={{ "--stacked": `${plateY(last / 2) - y + (last / 2 - index) * 9}px`, "--i": index } as CSSProperties}
            >
              <polygon
                points={`210,${y - 52} 400,${y} 210,${y + 52} 20,${y}`}
                className={`stroke-1 transition-[fill,stroke] duration-240 ${
                  index === active ? "fill-raised stroke-ink" : "fill-bg stroke-line-strong"
                }`}
              />
            </g>
          );
        })}
        <line
          x1="210"
          x2="210"
          y1={plateY(0)}
          y2={plateY(last)}
          strokeDasharray={SIGNAL_LENGTH}
          style={{ "--length": SIGNAL_LENGTH } as CSSProperties}
          className="layers-signal stroke-accent stroke-[1.5]"
        />
        {layers.map((layer, index) => (
          <circle
            key={layer.name}
            cx="210"
            cy={plateY(index)}
            r="3"
            className="layers-dot fill-accent"
            style={{ "--i": index } as CSSProperties}
          />
        ))}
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
              onClick={() => setActive(index)}
              className={`relative flex h-12 w-full items-center gap-5 border-t border-line text-left transition-colors duration-140 hover:text-ink focus-visible:-outline-offset-2 ${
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
          <Detail layer={layers[active]} />
        </div>
      </div>
    </div>
  );
}

/** Phones, tablets and pages without script: the same content, with the signal running down the side. */
function List() {
  return (
    <ol className="layers-list relative mt-10 pl-7">
      <span aria-hidden className="layers-rail absolute bottom-0 left-[3px] top-10 w-px bg-accent" />
      {layers.map((layer, index) => (
        <li
          key={layer.name}
          className="layers-item relative grid gap-x-6 gap-y-4 border-t border-line py-8 md:grid-cols-12"
          style={{ "--i": index } as CSSProperties}
        >
          <span aria-hidden className="absolute -left-7 top-[2.35rem] size-[7px] rounded-full bg-accent" />
          <p className="label pt-1 text-ink-2 md:col-span-3">
            {index + 1} / {layer.name}
          </p>
          <div className="md:col-span-9">
            <Detail layer={layer} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Detail({ layer }: { layer: (typeof layers)[number] }) {
  return (
    <>
      <p className="font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight tracking-[-0.01em] text-balance">
        {layer.question}
      </p>
      <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <div>
          <dt className="label text-ink-2">Proof</dt>
          <dd className="mt-1">{layer.proof}</dd>
        </div>
        <div>
          <dt className="label text-ink-2">Who it convinces</dt>
          <dd className="mt-1">{layer.convinces}</dd>
        </div>
      </dl>
    </>
  );
}
