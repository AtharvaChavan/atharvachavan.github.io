import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-margin py-8 text-sm text-ink-2">
        <p>
          {site.name} ({site.initials}), founder of{" "}
          <a
            href="https://brainmetron.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            BrainMetron
          </a>
        </p>
      </div>
    </footer>
  );
}
