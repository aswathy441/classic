"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Film } from "lucide-react";
import ProjectReelCard from "./ProjectReelCard";
import { allProjects, projectCategories } from "@/lib/projects-data";

// Filter tabs + animated grid of project cards.
export default function ProjectsShowcase({ limit, filters = true }) {
  const [cat, setCat] = useState("All");

  const tabs = ["All", ...projectCategories];
  const count = (c) => (c === "All" ? allProjects.length : allProjects.filter((p) => p.category === c).length);

  const list = useMemo(() => {
    const l = cat === "All" ? allProjects : allProjects.filter((p) => p.category === cat);
    return limit ? l.slice(0, limit) : l;
  }, [cat, limit]);

  return (
    <div>
      {filters && (
        <LayoutGroup id="project-tabs">
          <div role="tablist" aria-label="Project category" className="mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-sand p-1.5">
            {tabs.map((t) => {
              const on = cat === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCat(t)}
                  className={`relative rounded-full px-5 py-2 text-xs font-medium transition-colors md:text-sm ${on ? "text-white" : "text-ink/70 hover:text-ink"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="project-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative">
                    {t} <span className={on ? "text-white/60" : "text-ink/40"}>{count(t)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      )}

      <motion.ul
        layout
        className="mx-auto mt-10 grid grid-cols-[repeat(auto-fit,minmax(15rem,20rem))] justify-center gap-5 p-0 lg:gap-7"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectReelCard key={p.id} p={p} i={i} />
          ))}
        </AnimatePresence>
      </motion.ul>

      {list.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-10 flex max-w-sm flex-col items-center rounded-3xl border border-dashed border-black/15 px-6 py-12 text-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach text-brand">
            <Film size={20} />
          </span>
          <p className="mt-4 text-sm font-semibold">{cat} projects are coming soon</p>
          <p className="mt-1 text-xs text-ink/60">We are adding new projects regularly.</p>
        </motion.div>
      )}
    </div>
  );
}
