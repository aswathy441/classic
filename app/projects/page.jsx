import Navbar from "@/components/Navbar";
import ProjectsHero from "@/components/ProjectsHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Projects | Classic Furnishing, Thrissur",
  description:
    "Browse homes, villas and commercial spaces furnished by Classic Furnishing in Thrissur, with curtains, blinds and flooring.",
};

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <ProjectsHero />
      <ProjectsGrid />
      <Footer />
    </main>
  );
}
