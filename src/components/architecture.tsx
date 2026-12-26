import { framework, layers } from "@/content/architecture";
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

      <div className="mt-24 grid gap-x-6 gap-y-6 md:mt-32 md:grid-cols-12">
        <h3 className="label pt-1.5 text-ink-2 md:col-span-3">The same idea in fleet AI</h3>
        <p className="max-w-[58ch] text-lead text-ink-2 md:col-span-9">
          A fleet safety system has five layers. Each raises a technical question, and each has someone who needs the
          answer before the contract is signed.
        </p>
      </div>

      <LayerExplorer />

      {/* Phones, reduced motion and pages without script get the same content as a list. */}
      <ol className="layer-list mt-12 border-b border-line">
        {layers.map((layer, index) => (
          <li key={layer.name} className="grid gap-x-6 gap-y-4 border-t border-line py-8 md:grid-cols-12">
            <p className="label pt-1 text-ink-2 md:col-span-3">
              {index + 1} / {layer.name}
            </p>
            <div className="md:col-span-9">
              <LayerDetail layer={layer} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function LayerDetail({ layer }: { layer: (typeof layers)[number] }) {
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
