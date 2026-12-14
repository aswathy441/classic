"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Home, Play } from "lucide-react";
import SafeImage from "./SafeImage";

const ease = [0.22, 1, 0.36, 1];

// Card for one project. Clicking it opens that project's details page.
// Every class is written out in full so Tailwind can generate it.
export default function ProjectReelCard({ p, i = 0 }) {
  const Icon = p.category === "Commercial" ? Building2 : Home;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease }}
      className="list-none"
    >
      <Link
        href={`/projects/${p.slug}`}
        aria-label={`View ${p.name} project details`}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-charcoal text-left shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        {/* background: your photo if given, otherwise a curtain-stripe pattern */}
        {p.cover ? (
          <SafeImage
            src={p.cover}
            alt={`${p.name} – ${p.category.toLowerCase()} furnishing project by Classic Furnishing`}
            className="absolute inset-0 h-full w-full transition duration-[900ms] group-hover:scale-110"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#2a1d1c] via-[#4a2323] to-brand transition duration-700 group-hover:scale-110" />
            <div
              aria-hidden="true"
              className="absolute -inset-x-8 inset-y-0 transition duration-[900ms] group-hover:translate-x-4"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 12px, transparent 12px 28px)",
                WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.15) 100%)",
                maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.15) 100%)",
              }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/30 blur-[70px] transition duration-700 group-hover:scale-125" />
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        {/* top row */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
            <Icon size={12} /> {p.category}
          </span>
          <span className="flex h-9 w-9 -translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:rotate-45 group-hover:opacity-100">
            <ArrowUpRight size={16} />
          </span>
        </div>

        {/* play button */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/40 motion-safe:animate-ping" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand shadow-xl transition duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
            <Play size={24} className="ml-0.5 fill-current" />
          </span>
        </div>

        {/* name */}
        <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
          <h3 className="text-xl font-semibold leading-snug md:text-2xl">{p.name}</h3>
          {p.description && (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">{p.description}</p>
          )}
          <div className="mt-3 flex items-center gap-3 text-xs font-medium text-white/80">
            <span className="h-px w-8 bg-white/60 transition-all duration-500 group-hover:w-14 group-hover:bg-white" />
            View project
          </div>
        </div>
      </Link>
    </motion.li>
  );
}
