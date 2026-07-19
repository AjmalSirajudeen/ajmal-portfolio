import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
    </main>
  );
}
