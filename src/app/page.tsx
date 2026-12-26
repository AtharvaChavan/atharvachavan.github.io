import { Hero } from "@/components/hero";
import { sections } from "@/lib/site";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      {/* Empty frames so navigation can be tried. Phase 3 replaces them with the real sections. */}
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          tabIndex={-1}
          aria-labelledby={`${section.id}-title`}
          className="border-t border-line"
        >
          <div className="page-margin grid min-h-[70svh] content-start gap-6 py-[clamp(96px,14vw,192px)] md:grid-cols-12">
            <p className="label text-ink-2 md:col-span-3">
              {String(index + 1).padStart(2, "0")} / {section.label}
            </p>
            <h2 id={`${section.id}-title`} className="font-display text-h2 md:col-span-9">
              {section.label}
            </h2>
          </div>
        </section>
      ))}
    </main>
  );
}
