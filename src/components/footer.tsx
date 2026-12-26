import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-margin flex flex-col gap-x-8 gap-y-2 py-8 text-sm text-ink-2 md:flex-row md:items-center md:justify-between">
        <p>
          {site.name}, founder of{" "}
          <a
            href="https://brainmetron.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            BrainMetron
          </a>
        </p>
        <p>Set in Instrument Serif, Inter and Geist Mono. Built with Next.js.</p>
      </div>
    </footer>
  );
}
