export const framework = [
  {
    term: "Relationships",
    detail: "Know who decides, who uses the product and who signs. Speak to each of them in their own terms.",
  },
  {
    term: "Client satisfaction",
    detail: "Agree what a good result looks like, then keep checking it with the people who live with it.",
  },
  {
    term: "Ownership",
    detail: "Stay on it from the first demo to onboarding, and answer for the result.",
  },
  { term: "The deal", detail: "It closes because the first three held, and the client is onboarded." },
] as const;

/** From the vehicle up to the boardroom. */
export const layers = [
  {
    name: "Vehicle and edge AI",
    question: "Does it detect the right events on the road?",
    proof: "Pilot on the customer’s own vehicles",
    convinces: "Safety lead",
  },
  {
    name: "Connectivity",
    question: "What does video cost to move?",
    proof: "Measured data use per vehicle",
    convinces: "Operations",
  },
  {
    name: "Cloud and APIs",
    question: "Does it fit the systems already in place?",
    proof: "Working integration, provisioning and single sign-on",
    convinces: "IT and security",
  },
  {
    name: "Workflow",
    question: "Will managers act on it?",
    proof: "Coaching used during the pilot",
    convinces: "Fleet managers",
  },
  {
    name: "Commercial case",
    question: "Is it worth rolling out?",
    proof: "Pilot results against agreed criteria",
    convinces: "CFO and sponsor",
  },
] as const;
