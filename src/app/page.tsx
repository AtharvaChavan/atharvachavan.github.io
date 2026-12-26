import { Architecture } from "@/components/architecture";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Impact } from "@/components/impact";
import { Metrics } from "@/components/metrics";
import { Writing } from "@/components/writing";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Metrics />
      <Impact />
      <Architecture />
      <Writing />
      <Contact />
    </main>
  );
}
