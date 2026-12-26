import Link from "next/link";
import { dispatches, formatDate } from "@/content/writing";
import { Section } from "./section";

export function Writing() {
  return (
    <Section id="writing" index="03" label="Writing" title="Notes in progress.">
      <ul className="mt-16 border-b border-line md:mt-24">
        {dispatches.map((dispatch) => (
          <li key={dispatch.slug} className="border-t border-line">
            <Link
              href={`/writing/${dispatch.slug}`}
              prefetch={false}
              className="grid gap-x-6 gap-y-2 py-8 transition-colors duration-140 hover:bg-surface md:grid-cols-12 md:items-baseline"
            >
              <span className="label text-ink-2 md:col-span-3">
                {dispatch.date ? <time dateTime={dispatch.date}>{formatDate(dispatch.date)}</time> : "[Draft]"}
              </span>
              <span className="md:col-span-9">
                <span className="block font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight tracking-[-0.01em]">
                  {dispatch.title}
                </span>
                <span className="mt-2 block text-ink-2">{dispatch.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
