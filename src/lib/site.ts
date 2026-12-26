export const site = {
  name: "Atharva Chavan",
  role: "Head of Sales Engineering, ANZ",
  employer: "LightMetrics",
  url: "https://atharvachavan.github.io",
  title: "Atharva Chavan | Head of Sales Engineering, ANZ",
  description:
    "I lead technical pre-sales for ANZ at LightMetrics, taking video telematics and fleet safety AI from first demo to onboarded customer.",
  email: "Atharvachavan1@gmail.com",
  linkedin: "https://www.linkedin.com/in/atharvachavan/",
  github: "https://github.com/AtharvaChavan",
} as const;

export const sections = [
  { id: "impact", label: "Impact" },
  { id: "architecture", label: "Architecture" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
