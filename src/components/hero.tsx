import { EdgeField } from "./edge-field";
import { site } from "@/lib/site";
import { StatusStrip } from "./status-strip";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col">
      <EdgeField />

      <div className="page-margin pointer-events-none relative flex flex-1 flex-col justify-center pb-16 pt-32">
        <p data-quiet className="label pointer-events-auto mb-8 w-fit bg-bg text-ink-2">
          {site.role} / {site.employer}
        </p>
        <h1
          id="hero-title"
          data-quiet
          className="animate-rise pointer-events-auto max-w-[13ch] font-display text-display text-balance"
        >
          The technical case behind <em>enterprise decisions.</em>
        </h1>

        <p data-quiet className="pointer-events-auto mt-10 max-w-[58ch] bg-bg text-lead text-ink-2">
          I lead technical pre-sales for ANZ at LightMetrics, taking video telematics and fleet safety AI from first
          demo to onboarded customer. Before that, enterprise contract software at Icertis, across the US.
        </p>

        <div data-quiet className="pointer-events-auto mt-10 flex w-fit flex-wrap gap-3">
          <a
            href="#impact"
            className="flex h-12 items-center rounded-[2px] bg-ink px-6 text-sm font-medium text-bg transition-opacity duration-140 hover:opacity-85"
          >
            Selected Impact
          </a>
          <a
            href="#contact"
            className="flex h-12 items-center rounded-[2px] border border-line-strong bg-bg px-6 text-sm font-medium transition-colors duration-140 hover:bg-raised"
          >
            Connect
          </a>
        </div>
      </div>

      <div data-quiet className="relative border-t border-line bg-bg">
        <div className="page-margin py-5">
          <StatusStrip />
        </div>
      </div>
    </section>
  );
}
