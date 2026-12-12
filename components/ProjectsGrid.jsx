"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/projects-data";

const PAGE_SIZE = 6; // cards shown first, and added on each "Load More"

export default function ProjectsGrid() {
  const [visible, setVisible] = useState(PAGE_SIZE);

  const list = projects;
  const shown = list.slice(0, visible);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Our Projects</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mx-auto max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
              Every Home Tells a Different Story
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-ink/70 md:text-sm">
              Hover over a project to see its details, or open it to view the full photo gallery.
            </p>
          </Reveal>
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="lg:[&:nth-child(3n+2)]:mt-10"
              >
                <ProjectCard p={p} i={i} className="h-[26rem] md:h-[30rem]" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* load more */}
        <div className="mt-14 text-center">
          <p className="text-xs text-ink/60">
            Showing {shown.length} of {list.length} project{list.length === 1 ? "" : "s"}
          </p>
          <div className="mx-auto mt-3 h-1 w-40 overflow-hidden rounded-full bg-black/10">
            <motion.div
              className="h-full rounded-full bg-brand"
              animate={{ width: `${list.length ? (shown.length / list.length) * 100 : 0}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          {visible < list.length && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="btn-dark group mt-6 !rounded-full !px-7 !py-3"
            >
              Load More Projects
              <ArrowDown size={15} className="transition group-hover:translate-y-0.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
