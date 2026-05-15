import HeroBanner from "@/components/HeroBanner";
import AboutSection from "@/components/AboutSection";
import PhilosophySection from "@/components/PhilosophySection";
import ProjectSection from "@/components/ProjectSection";
import ExploreSection from "@/components/ExploreSection";
import PortfolioSection from "@/components/PortfolioSection";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

const projects = [
  {
    name: "Infinix",
    launch: "GCC LAUNCH 2025",
    image: "https://picsum.photos/seed/infinix-phones/1200/900",
    tint: "neutral",
    reverse: false,
    members: ["Name", "Name", "Name"],
  },
  {
    name: "Jetour",
    launch: "GCC LAUNCH 2025",
    image: "https://picsum.photos/seed/jetour-suv/1200/900",
    tint: "warm",
    reverse: true,
    members: ["Name", "Name", "Name"],
  },
  {
    name: "Mercedes",
    launch: "GCC LAUNCH 2025",
    image: "https://picsum.photos/seed/mercedes-gwagon/1200/900",
    tint: "cool",
    reverse: false,
    members: ["Name", "Name", "Name"],
  },
  {
    name: "New Balance",
    launch: "GCC LAUNCH 2025",
    image: "https://picsum.photos/seed/newbalance-sneakers/1200/900",
    tint: "sepia",
    reverse: true,
    members: ["Name", "Name", "Name"],
  },
];

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <AboutSection />
      <PhilosophySection />
      {projects.map((p) => (
        <ProjectSection key={p.name} {...p} />
      ))}
      <ExploreSection />
      <PortfolioSection />
      <TeamSection />
      <Footer />
    </main>
  );
}
