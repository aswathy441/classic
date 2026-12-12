"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import SafeImage from "./SafeImage";

const ease = [0.22, 1, 0.36, 1];
const sft = (n) => `${n.toLocaleString("en-IN")} Sft`;

/*
  Shared project card (home page + /projects).
  At rest it shows only the photo. On mouse hover the photo zooms, a dark/brand
  overlay fades in and the owner name + full details slide up one by one.
  Touch screens have no hover, so the same animation plays automatically when
  the card scrolls into the middle of the screen.
  NOTE: every Tailwind class below is written out in full (no string building),
  otherwise Tailwind will not generate it.
*/
const ZOOM =
  "transition duration-[900ms] [@media(hover:hover)]:group-hover:scale-110 [@media(hover:none)]:group-data-[active=true]:scale-110";
const FADE =
  "opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:opacity-100";
const RISE =
  "translate-y-5 opacity-0 transition duration-500 ease-out [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:translate-y-0 [@media(hover:none)]:group-data-[active=true]:opacity-100";
const GROW =
  "origin-left scale-x-0 transition duration-700 ease-out [@media(hover:hover)]:group-hover:scale-x-100 [@media(hover:none)]:group-data-[active=true]:scale-x-100";
const ARROW =
  "-translate-y-3 opacity-0 transition duration-500 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:rotate-45 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:translate-y-0 [@media(hover:none)]:group-data-[active=true]:rotate-45 [@media(hover:none)]:group-data-[active=true]:opacity-100";

export default function ProjectCard({ p, i = 0, className = "", size = "md" }) {
  const ref = useRef(null);
  const active = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const sm = size === "sm";
  const d = (n) => ({ transitionDelay: `${n * 70}ms` });

  const areas = [
    { label: "Ground Floor", value: p.ground },
    p.first > 0 && { label: "First Floor", value: p.first },
    p.porch > 0 && { label: "Porch", value: p.porch },
    { label: "Total", value: p.total, strong: true },
  ].filter(Boolean);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.12, ease }}
    >
      <Link
        href={`/projects/${p.slug}`}
        aria-label={`${p.owner}, ${p.house}, ${p.address}`}
        data-active={active}
        className={`group relative block overflow-hidden rounded-2xl bg-sand shadow-sm ${className}`}
      >
        <SafeImage src={p.cover} alt={p.label} className={`h-full w-full ${ZOOM}`} />

        {/* overlay (hidden until hover) */}
        <div className={`absolute inset-0 bg-gradient-to-t from-brand/95 via-black/70 to-black/35 ${FADE}`} />

        {/* corner arrow */}
        <span
          style={d(0)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink ${ARROW}`}
        >
          <ArrowUpRight size={16} />
        </span>

        {/* details (hidden until hover) */}
        <div className={`absolute inset-x-0 bottom-0 text-white ${sm ? "p-4" : "p-6"}`}>
          <h3 style={d(0)} className={`font-semibold leading-snug ${RISE} ${sm ? "text-sm md:text-lg" : "text-2xl"}`}>
            {p.owner}
          </h3>
          <p style={d(1)} className={`mt-1 font-medium text-white/95 ${RISE} ${sm ? "text-[11px] md:text-sm" : "text-base"}`}>
            {p.house}
          </p>
          <p style={d(2)} className={`mt-1 flex items-center gap-1.5 text-white/80 ${RISE} ${sm ? "text-[10px] md:text-xs" : "text-xs"}`}>
            <MapPin size={sm ? 11 : 13} className="shrink-0" /> {p.address}
          </p>

          <div style={d(3)} className={`mt-3 h-px bg-white/30 ${GROW}`} />

          <dl className={`mt-3 grid grid-cols-2 gap-x-3 gap-y-2 ${sm ? "text-[10px] md:text-[11px]" : "text-xs"}`}>
            {areas.map((a, k) => (
              <div key={a.label} style={d(4 + k)} className={RISE}>
                <dt className="text-white/60">{a.label}</dt>
                <dd className={a.strong ? "font-semibold" : "font-medium"}>{sft(a.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Link>
    </motion.div>
  );
}
