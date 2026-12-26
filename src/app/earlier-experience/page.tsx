import type { Metadata } from "next";
import { site } from "@/lib/site";

// Reached by its address only: nothing links here and search engines are asked to skip it.
export const metadata: Metadata = {
  title: `Earlier experience | ${site.name}`,
  description: "Earlier roles, education and other contact details.",
  alternates: { canonical: "/earlier-experience" },
  robots: { index: false, follow: false },
};

const roles = [
  {
    title: "Founder and CEO",
    place: "BrainMetron",
    period: "March 2020 to present",
    detail: "Chess, programming and language teaching, online and in person, from beginner to advanced.",
  },
  { title: "Technical Intern", place: "Paytm, remote", period: "January 2022 to July 2022" },
  {
    title: "Subject Matter Expert, Computer Science",
    place: "Chegg",
    period: "November 2020 to July 2022",
    detail: "Answered computer science questions and explained the concepts behind them to students.",
  },
  {
    title: "Digital Director",
    place: "Saanvi Aquatech Water Purifier Sales and Services, and Phoenix Kitchen Appliances, Pune",
    period: "March 2020 to June 2022",
    detail: "SEO and PPC, link building, content marketing and social media.",
  },
  {
    title: "Pre-Education Training Program (PEP-21)",
    place: "EPAM Systems",
    period: "August 2020 to September 2021",
    detail: "Sessions run by EPAM’s senior architects and product development engineers.",
  },
  {
    title: "Employability Skills Development Training",
    place: "Zensar Technologies",
    period: "August 2020 to March 2021",
    detail: "Training for work in the IT industry.",
  },
  {
    title: "Member, Board of Directors",
    place: "EDC Phoenix, DYPCOE Akurdi",
    period: "June 2019 to July 2022",
  },
  {
    title: "Campus Ambassador",
    place: "Eximius, IIM Bangalore",
    period: "April 2019 to August 2019",
    detail: "Promoted the event online and on campus, and brought students to its workshops and speaker sessions.",
  },
];

const education = [
  {
    title: "B.E. Information Technology, with Honours in Data Science",
    place: "D. Y. Patil College of Engineering, Akurdi, Pune",
    period: "2018 to 2022",
  },
  { title: "Senior Secondary (XII), Science", place: "Nowrosjee Wadia College, Pune", period: "2018" },
  { title: "Secondary (X)", place: "Sinhgad City School, Pune", period: "2016" },
];

const skills = [
  "Solution architecture",
  "CLM and business APIs",
  "Executive demos",
  "Python and APIs",
  "Proofs of concept",
  "RFP and RFI response",
  "Fleet safety AI and IoT",
  "Client discovery",
];

const contacts = [
  { label: "+91 72766 51590", href: "tel:+917276651590" },
  { label: "WhatsApp", href: "https://wa.me/917276651590" },
  { label: "Telegram", href: "https://t.me/BrainMetron/" },
  { label: "Atharva.chavan.official@gmail.com", href: "mailto:Atharva.chavan.official@gmail.com" },
  { label: "Facebook", href: "https://www.facebook.com/AtharvaChavan4u" },
  { label: "Instagram", href: "https://www.instagram.com/atharva.chavan.official" },
  { label: "X (Twitter)", href: "https://twitter.com/Atharvachavan4u" },
];

export default function EarlierExperience() {
  return (
    <main id="main" className="page-margin pb-32 pt-40">
      <h1 className="font-display text-h2">Earlier experience</h1>
      <Block title="Roles and training">
        <Entries items={roles} />
      </Block>
      <Block title="Education">
        <Entries items={education} />
      </Block>
      <Block title="Skills">
        <p className="max-w-[66ch] text-ink-2">{skills.join(", ")}.</p>
      </Block>
      <Block title="Outside work">
        <p className="max-w-[66ch] text-ink-2">Investing: start early, start wise. Always keen to explore new opportunities.</p>
      </Block>
      <Block title="Other contacts">
        <ul className="flex flex-wrap gap-x-8">
          {contacts.map((contact) => (
            <li key={contact.href}>
              <a
                href={contact.href}
                className="inline-flex min-h-11 items-center break-all underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                {contact.label}
              </a>
            </li>
          ))}
        </ul>
      </Block>
    </main>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 grid gap-x-6 gap-y-6 border-t border-line pt-8 md:grid-cols-12">
      <h2 className="label pt-1 text-ink-2 md:col-span-3">{title}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

type Entry = { title: string; place: string; period: string; detail?: string };

function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="space-y-8">
      {items.map((item) => (
        <li key={item.title} className="grid gap-x-6 gap-y-1 md:grid-cols-9">
          <div className="md:col-span-6">
            <h3 className="font-display text-xl">{item.title}</h3>
            <p className="text-sm">{item.place}</p>
            {item.detail ? <p className="mt-2 max-w-[58ch] text-sm text-ink-2">{item.detail}</p> : null}
          </div>
          <p className="text-sm text-ink-2 md:col-span-3 md:text-right">{item.period}</p>
        </li>
      ))}
    </ul>
  );
}
