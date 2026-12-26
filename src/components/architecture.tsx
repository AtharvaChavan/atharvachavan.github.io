import { framework } from "@/content/architecture";
import { LayerExplorer } from "./layer-explorer";
import { Section } from "./section";

export function Architecture() {
  return (
    <Section id="architecture" index="02" label="Architecture" title="Every layer has a buyer.">
      <div className="mt-16 grid gap-x-6 gap-y-8 md:mt-24 md:grid-cols-12">
        <h3 className="label pt-1 text-ink-2 md:col-span-3">How a deal is earned</h3>
        <ol className="border-b border-line md:col-span-9">
          {framework.map((step, index) => (
            <li key={step.term} className="grid gap-x-6 gap-y-1 border-t border-line py-6 md:grid-cols-9 md:items-baseline">
              <p className="flex items-baseline gap-5 font-display text-2xl tracking-[-0.01em] md:col-span-4">
                <span className="label text-ink-2">{index + 1}</span>
                {step.term}
              </p>
              <p className="text-ink-2 md:col-span-5">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>

      <LayerExplorer />
    </Section>
  );
}
