import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <main id="main" className="page-margin flex min-h-[80svh] flex-col items-start justify-center py-32">
      <p className="label text-ink-2">404</p>
      <h1 className="mt-6 font-display text-h2">This page isn’t here.</h1>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 hover:decoration-ink"
      >
        Go to the home page
      </Link>
    </main>
  );
}
