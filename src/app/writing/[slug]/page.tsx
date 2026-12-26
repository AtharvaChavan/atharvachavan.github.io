import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dispatches, formatDate } from "@/content/writing";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return dispatches.map(({ slug }) => ({ slug }));
}

async function findDispatch({ params }: Props) {
  const { slug } = await params;
  return dispatches.find((dispatch) => dispatch.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, date, slug } = await findDispatch(props);
  return {
    title: `${title} | ${site.name}`,
    description: summary,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: { type: "article", title, description: summary, url: `/writing/${slug}` },
    // Drafts can be read, but stay out of search results.
    robots: date ? undefined : { index: false },
  };
}

export default async function DispatchPage(props: Props) {
  const { slug, title, summary, date } = await findDispatch(props);
  const { default: Content } = await import(`@/content/writing/${slug}.mdx`);

  return (
    <main id="main" className="page-margin pb-32 pt-40">
      <article className="max-w-[66ch]">
        <p className="label text-ink-2">{date ? <time dateTime={date}>{formatDate(date)}</time> : "[Draft]"}</p>
        <h1 className="mt-6 font-display text-h2 text-balance">{title}</h1>
        <p className="mt-6 text-lead text-ink-2">{summary}</p>
        <hr className="mt-12 border-line" />
        <Content />
      </article>
      <Link
        href="/#writing"
        className="mt-20 inline-flex min-h-11 items-center text-sm underline decoration-line-strong underline-offset-4 hover:decoration-ink"
      >
        All writing
      </Link>
    </main>
  );
}
