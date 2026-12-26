"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import * as m from "motion/react-m";
import { site } from "@/lib/site";
import { useCopyEmail } from "@/lib/use-copy-email";
import { Section } from "./section";

const linkClass =
  "flex h-12 items-center gap-2 rounded-[2px] border border-line-strong px-6 text-sm font-medium transition-colors duration-140 hover:bg-raised";

export function Contact() {
  const { copyState, copyLabel, copyStatus, copyEmail } = useCopyEmail();

  return (
    <Section id="contact" index="03" label="Contact" title="For executive conversations, advisory and speaking.">
      <div className="mt-12 grid gap-x-6 md:grid-cols-12">
        <div className="md:col-span-9 md:col-start-4">
          <p className="mb-6 text-lead text-ink-2">My Australian clients call me {site.initials}. You can too.</p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center break-all text-lead underline decoration-line-strong underline-offset-8 transition-colors duration-140 hover:decoration-ink"
          >
            {site.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <m.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={copyEmail}
              className="flex h-12 min-w-40 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-bg transition-opacity duration-140 hover:opacity-85"
            >
              {copyState === "copied" ? (
                <Check aria-hidden className="size-4 stroke-[1.5]" />
              ) : (
                <Copy aria-hidden className="size-4 stroke-[1.5]" />
              )}
              {copyLabel}
            </m.button>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
              <ArrowUpRight aria-hidden className="size-4 stroke-[1.5]" />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
              <ArrowUpRight aria-hidden className="size-4 stroke-[1.5]" />
            </a>
          </div>
          <p role="status" className="sr-only">
            {copyStatus}
          </p>
        </div>
      </div>
    </Section>
  );
}
