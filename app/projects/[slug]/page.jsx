import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectDetails from "@/components/ProjectDetails";
import Footer from "@/components/Footer";
import { allProjects, getProject } from "@/lib/projects-data";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = `${p.name} – ${p.category} Furnishing Project`;
  const description =
    p.description ||
    `${p.name}: a ${p.category.toLowerCase()} furnishing project by Classic Furnishing, Thrissur. See the project and watch the reel.`;
  const url = `/projects/${p.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, ...(p.cover ? { images: [{ url: p.cover }] } : {}) },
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
