"use client";

import * as m from "motion/react-m";
import type { SectionId } from "@/lib/site";

type Props = { id: SectionId; index: string; label: string; title: string; children: React.ReactNode };

export function Section({ id, index, label, title, children }: Props) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="page-margin py-[clamp(96px,14vw,192px)]">
        <div className="grid gap-x-6 gap-y-6 md:grid-cols-12">
          <p className="label pt-2 text-ink-2 md:col-span-3">
            {index} / {label}
          </p>
          {/* Moves once and is never hidden, so it reads without script. */}
          <m.h2
            id={`${id}-title`}
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[18ch] font-display text-h2 text-balance md:col-span-9"
          >
            {title}
          </m.h2>
        </div>
        {children}
      </div>
    </section>
  );
}
