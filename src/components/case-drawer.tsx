"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/content/impact";
import { pauseScroll } from "@/lib/scroll";

type Props = { study: CaseStudy | null; onClose: () => void };

export function CaseDrawer({ study, onClose }: Props) {
  const lastSlug = useRef<string | null>(null);

  useEffect(() => {
    if (!study) return;
    lastSlug.current = study.slug;
    pauseScroll(true);
    return () => pauseScroll(false);
  }, [study]);

  return (
    <Dialog.Root open={study !== null} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {study ? (
          <Dialog.Portal forceMount key={study.slug}>
            <Dialog.Overlay asChild forceMount>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.24 } }}
                className="fixed inset-0 z-40 bg-black/60"
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                document.getElementById(`row-${lastSlug.current}`)?.focus({ preventScroll: true });
              }}
            >
              <m.div
                data-lenis-prevent
                initial={{ x: "100%", opacity: 0.6 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.6, transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }}
                transition={{ type: "spring", stiffness: 260, damping: 32, mass: 1 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-y-auto border-l border-line-strong bg-surface px-[clamp(20px,5vw,56px)] pb-20 pt-6"
              >
                <CaseContent study={study} />
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function CaseContent({ study }: { study: CaseStudy }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="label text-ink-2">
          {study.employer} / {study.period}
        </p>
        <Dialog.Close
          aria-label="Close"
          className="-mr-3 flex size-11 shrink-0 items-center justify-center rounded-[2px] text-ink-2 transition-colors duration-140 hover:text-ink"
        >
          <X aria-hidden className="size-5 stroke-[1.5]" />
        </Dialog.Close>
      </div>

      <Dialog.Title className="mt-10 font-display text-h2 text-balance">{study.title}</Dialog.Title>

      <p className="mt-10 flex flex-wrap items-baseline gap-x-4 border-y border-line py-6">
        <span className="font-mono text-[clamp(2.25rem,1.6rem+1.9vw,3.25rem)] leading-none tracking-[-0.04em] tabular-nums">
          {study.figure}
        </span>
        <span className="text-ink-2">{study.figureLabel}</span>
      </p>

      <Part label="Context">
        <p>{study.context}</p>
      </Part>
      <Part label="Lever">
        <div className="space-y-4">
          {study.lever.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {study.work ? (
          <>
            <p className="mt-8 text-ink-2">Integration work delivered at Icertis:</p>
            <dl className="mt-3 border-b border-line">
              {study.work.map((item) => (
                <div key={item.client} className="border-t border-line py-3">
                  <dt>{item.client}</dt>
                  <dd className="text-sm text-ink-2">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : null}
      </Part>
      <Part label="Outcome">
        <p>{study.outcome}</p>
      </Part>
    </>
  );
}

function Part({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="label mb-3 text-ink-2">{label}</h3>
      {children}
    </section>
  );
}
