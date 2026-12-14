"use client";
import { Instagram } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import ProjectsShowcase from "./ProjectsShowcase";

const INSTAGRAM = "https://www.instagram.com/classic.furnishings.kerala/";

export default function ProjectsGrid() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Our Projects</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mx-auto max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
              Every Space Tells a Different Story
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-ink/70 md:text-sm">
              Residential and commercial projects furnished by our team. Tap any project to see its details and watch the reel.
            </p>
          </Reveal>
        </div>

        <ProjectsShowcase />

        <Reveal className="mt-14 text-center">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn-dark !rounded-full !px-7 !py-3">
            <Instagram size={15} /> More on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
