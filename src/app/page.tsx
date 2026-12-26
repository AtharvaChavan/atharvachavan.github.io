import { Architecture } from "@/components/architecture";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Impact } from "@/components/impact";
import { Metrics } from "@/components/metrics";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Metrics />
      <Impact />
      <Architecture />
      <Contact />
    </main>
  );
}
