import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectDetails from "@/components/ProjectDetails";
import Footer from "@/components/Footer";
import { projects, getProject } from "@/lib/projects-data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.label} | Projects | Classic Furnishing`,
    description: `${p.label}, ${p.address}. ${p.total} Sft ${p.type.toLowerCase()} furnished by Classic Furnishing.`,
  };
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <main>
      <Navbar />
      <ProjectDetails project={project} />
      <Footer />
    </main>
  );
}
