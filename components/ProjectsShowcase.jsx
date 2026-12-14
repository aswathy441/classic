"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ExternalLink, Film, X } from "lucide-react";
import ProjectReelCard from "./ProjectReelCard";
import { allProjects, projectCategories, reelEmbedUrl, reelUrl } from "@/lib/projects-data";

const ease = [0.22, 1, 0.36, 1];

function ReelModal({ p, onClose }) {
  // Esc closes, page behind stops scrolling while the reel is open
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} reel`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ duration: 0.45, ease }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-[24rem] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{p.name}</p>
            <p className="text-[11px] text-ink/60">{p.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close reel"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand transition hover:bg-brand hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="relative h-[68vh] max-h-[620px] min-h-[420px] w-full bg-sand">
          <p className="absolute inset-0 flex items-center justify-center text-xs text-ink/50">Loading reel…</p>
          <iframe
            src={reelEmbedUrl(p.reel)}
            title={`${p.name} project reel on Instagram`}
            allow="encrypted-media; picture-in-picture; autoplay"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <a
          href={reelUrl(p.reel)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-medium transition hover:text-brand"
        >
          Open on Instagram <ExternalLink size={13} />
        </a>
      </motion.div>
    </motion.div>
  );
}

// Filter tabs + animated grid of reel cards + popup player.
//   limit   – show only the first N projects (home page)
//   filters – show the Residential / Commercial tabs
export default function ProjectsShowcase({ limit, filters = true }) {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);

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
            <ProjectReelCard key={p.id} p={p} i={i} onOpen={setOpen} />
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
          <p className="mt-1 text-xs text-ink/60">We are adding new project reels regularly.</p>
        </motion.div>
      )}

      <AnimatePresence>{open && <ReelModal key={open.id} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
