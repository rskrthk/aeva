import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Features } from "@/components/site/Features";
import { Gallery } from "@/components/site/Gallery";
import { Stats } from "@/components/site/Stats";
import { CaseStudies } from "@/components/site/CaseStudies";
import { News } from "@/components/site/News";
import { PreOrder } from "@/components/site/PreOrder";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "AEVA — Humanoid Robotics" },
      {
        name: "description",
        content:
          "Meet AEVA — a humanoid robot with 96% human motion, 24h runtime and 0.1mm precision. Pre-order now.",
      },
      { property: "og:title", content: "AEVA — Humanoid Robotics" },
      {
        property: "og:description",
        content:
          "Meet AEVA — a humanoid robot with 96% human motion, 24h runtime and 0.1mm precision.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative">
      <TopBar />
      <Nav />
      <Hero />
      <div className="border-y border-border py-8">
        <Marquee
          items={["Sharp Mind", "Like a Person", "Full Control", "No Strain", "Built for Earth"]}
          speed="slow"
        />
      </div>
      <Features />
      <Gallery />
      <Stats />
      <CaseStudies />
      <News />
      <PreOrder />
      <Footer />
    </main>
  );
}
