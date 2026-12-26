export const metrics = [
  { figure: "7 of 7", label: "Pilots that went on to onboarding", source: "LightMetrics, since March 2026" },
  { figure: "29%", label: "ANZ revenue increase", source: "LightMetrics, since March 2026" },
  { figure: "41%", label: "Shorter contract cycles", source: "Icertis, shown in the demo and held after go-live" },
  { figure: "86%+", label: "RFP and POC win rate", source: "Icertis, 2024 to 2026" },
] as const;

export type CaseStudy = {
  slug: string;
  title: string;
  employer: string;
  period: string;
  figure: string;
  figureLabel: string;
  context: string;
  lever: string[];
  work?: { client: string; detail: string }[];
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "opening-anz",
    title: "Opening ANZ with evidence",
    employer: "LightMetrics",
    period: "March 2026 to present",
    figure: "7 of 7",
    figureLabel: "pilots onboarded",
    context:
      "LightMetrics sells fleet safety AI to telematics providers, who take it to enterprise fleets. I lead technical pre-sales for Australia and New Zealand.",
    lever: [
      "Discovery, demos and pilots run in the Australian time zone, with everyone from the C-suite to field operations.",
      "I cover the technical path end to end: REST APIs, device provisioning, single sign-on and onboarding.",
    ],
    outcome: "All seven pilots went on to onboarding. ANZ revenue is up 29% since March 2026.",
  },
  {
    slug: "time-out-of-procurement",
    title: "Taking time out of procurement",
    employer: "Icertis",
    period: "January 2024 to March 2026",
    figure: "41%",
    figureLabel: "shorter contract cycles",
    context:
      "Enterprise contract management for US clients. The buyer already had its own system, so the question was whether Icertis would work with it.",
    lever: [
      "Solution design agreed with each stakeholder group before the formal process.",
      "A demo of Icertis integrated with the client’s own system, instead of a standard product tour.",
    ],
    outcome: "Contract cycles were 41% shorter in the demo, and the figure held after go-live.",
  },
  {
    slug: "winning-on-proof",
    title: "Winning on proof",
    employer: "Icertis",
    period: "January 2024 to March 2026",
    figure: "86%+",
    figureLabel: "win rate",
    context: "RFPs and proofs of concept for large enterprises.",
    lever: ["Custom integrations on Icertis business APIs, built for the evaluation."],
    work: [
      { client: "Bristol Myers Squibb", detail: "Outbound integrations and a platform upgrade from 7.17 to 8.6" },
      { client: "Stanford Health Care", detail: "Workday and DocuSign integrations" },
      { client: "Visteon", detail: "Single sign-on with OpenID Connect" },
    ],
    outcome: "A win rate above 86% across RFPs and proofs of concept.",
  },
  {
    slug: "building-the-bench",
    title: "Building the bench",
    employer: "LightMetrics",
    period: "March 2026 to present",
    figure: "3",
    figureLabel: "sales engineers I’m mentoring",
    context: "Sales engineering capability at LightMetrics.",
    lever: [
      "A 6-day enablement programme for sales engineers, which I designed and delivered.",
      "Ongoing mentoring for all three sales engineers in India, with training every quarter.",
    ],
    outcome: "I run active training sessions and help the team past blockers every day.",
  },
];
