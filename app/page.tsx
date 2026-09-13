import { About } from "@/components/about";
import { CaseStudies } from "@/components/case-studies";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Profile } from "@/components/profile";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <main>
      <SiteNav />
      <Hero />
      <About />
      <Profile />
      <Experience />
      <CaseStudies />
      <Contact />
    </main>
  );
}
