export const site = {
  name: "Atharva Chavan",
  /** What Australian clients call Atharva. The icon and share image carry it too. */
  initials: "AC",
  role: "Head of Sales Engineering, ANZ",
  employer: "LightMetrics",
  url: "https://atharvachavan.github.io",
  title: "Atharva Chavan (AC) | Head of Sales Engineering, ANZ",
  description:
    "I lead technical pre-sales for ANZ at LightMetrics, taking video telematics and fleet safety AI from first demo to onboarded customer.",
  email: "Atharvachavan1@gmail.com",
  linkedin: "https://www.linkedin.com/in/atharvachavan/",
  github: "https://github.com/AtharvaChavan",
} as const;

export const sections = [
  { id: "impact", label: "Impact" },
  { id: "architecture", label: "Architecture" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
