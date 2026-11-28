import { AboutSection } from "@/components/sections/AboutSection";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { WorksGrid } from "@/components/sections/WorksGrid";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flow-root">
        <Hero />
        <WorksGrid />
        <AboutSection />
      </main>
    </>
  );
}
