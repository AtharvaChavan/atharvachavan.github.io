import { metrics } from "@/content/impact";

export function Metrics() {
  return (
    <section aria-label="Results in figures" className="border-t border-line">
      {/* The 1px gaps show the line colour, which draws the dividers at every column count. */}
      <div className="page-margin">
        <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col bg-bg py-10 sm:px-6 lg:first:pl-0">
              <dt className="order-2 mt-5 text-sm">{metric.label}</dt>
              <dd className="order-1 whitespace-nowrap font-mono text-[clamp(2.25rem,1.6rem+1.9vw,3.25rem)] leading-none tracking-[-0.04em] tabular-nums">
                {metric.figure}
              </dd>
              <dd className="order-3 mt-1 text-sm text-ink-2">{metric.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
