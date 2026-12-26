export type Dispatch = {
  /** Matches the file name in src/content/writing. */
  slug: string;
  title: string;
  summary: string;
  /** Publication date as YYYY-MM-DD. Leave it out while the piece is a draft. */
  date?: string;
};

export const dispatches: Dispatch[] = [
  {
    slug: "a-pilot-is-a-contract-negotiation",
    title: "A pilot is a contract negotiation",
    summary: "Agree the success criteria before the hardware ships.",
  },
  {
    slug: "what-a-cfo-needs-from-an-edge-ai-demo",
    title: "What a CFO needs from an edge AI demo",
    summary: "Translating detection accuracy into cost and risk.",
  },
  {
    slug: "from-contracts-to-cameras",
    title: "From contracts to cameras",
    summary: "What selling contract software teaches about selling fleet AI.",
  },
];

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
