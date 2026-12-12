"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import Counter from "./Counter";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";

const ease = [0.22, 1, 0.36, 1];

/* ---------- hero with parallax image ---------- */
function Hero({ p }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const words = p.owner.split(" ");

  return (
    <section ref={ref} className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden bg-charcoal">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[10%] h-[120%]">
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
        >
          <SafeImage src={p.cover} alt={p.label} loading="eager" className="h-full w-full" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

      <div className="container-x relative pb-12 md:pb-16">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/75"
        >
          <Link href="/" className="transition hover:text-white">Home</Link>
          <span className="h-px w-4 bg-white/60" />
          <Link href="/projects" className="transition hover:text-white">Projects</Link>
          <span className="h-px w-4 bg-white/60" />
          <span className="text-white">{p.owner}</span>
        </motion.nav>

        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-5 flex items-center gap-2 text-sm text-white/85 md:text-base"
        >
          <MapPin size={16} /> {p.house}, {p.address}
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- area stats ---------- */
function Stats({ p }) {
  const items = [
    { label: "Ground Floor", value: p.ground },
    p.first > 0 && { label: "First Floor", value: p.first },
    p.porch > 0 && { label: "Porch", value: p.porch },
    { label: "Total Area", value: p.total, highlight: true },
  ].filter(Boolean);

  return (
    <section className="relative z-10 -mt-10 md:-mt-14">
      <div className="container-x">
        <div className={`grid gap-4 ${items.length === 4 ? "grid-cols-2 lg:grid-cols-4" : items.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              whileHover={{ y: -6 }}
              className={`rounded-2xl p-6 text-center shadow-lg ${it.highlight ? "bg-brand text-white" : "bg-white text-ink"}`}
            >
              <p className={`text-xs ${it.highlight ? "text-white/80" : "text-ink/60"}`}>{it.label}</p>
              <p className="mt-2 text-2xl font-semibold md:text-3xl">
                <Counter to={it.value} />
                <span className="ml-1 text-sm font-medium opacity-70">Sft</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- about the project ---------- */
function About({ p }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <Reveal><SectionLabel>About This Project</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
              A {p.type.toLowerCase()} furnished to feel complete
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/70 md:text-[15px]">{p.description}</p>
          </Reveal>
        </div>

        <div className="rounded-2xl bg-[#F5EDEA] p-7">
          <Reveal><h3 className="text-sm font-semibold">Project Details</h3></Reveal>
          <dl className="mt-4 divide-y divide-black/10 text-sm">
            {[
              ["Owner", p.owner],
              ["House", p.house],
              ["Location", p.address],
              ["Type", p.type],
              ["Completed", p.year],
              ["Total Area", `${p.total.toLocaleString("en-IN")} Sft`],
            ].map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease }}
                className="flex justify-between gap-4 py-3"
              >
                <dt className="text-ink/60">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </motion.div>
            ))}
          </dl>
          <p className="mb-3 mt-5 text-sm font-semibold">Work Done</p>
          <ul className="space-y-2.5">
            {p.work.map((w, k) => (
              <motion.li
                key={w}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: 0.1 + k * 0.1, ease }}
                className="flex items-center gap-3 text-sm text-ink/80"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={12} />
                </span>
                {w}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- gallery + lightbox ---------- */
function Gallery({ p }) {
  const [active, setActive] = useState(null);
  const count = p.gallery.length;
  const close = useCallback(() => setActive(null), []);
  const step = useCallback((d) => setActive((a) => (a === null ? a : (a + d + count) % count)), [count]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <section className="bg-[#F5EDEA] py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Project Gallery</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold md:text-4xl">Photos From The Site</h2>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {p.gallery.map((src, i) => (
            <motion.button
              key={src + i}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease }}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-sand"
              aria-label={`Open photo ${i + 1}`}
            >
              <SafeImage
                src={src}
                alt={`${p.label} photo ${i + 1}`}
                className="h-auto w-full transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-brand/0 transition duration-500 group-hover:bg-brand/35" />
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                <ArrowUpRight size={20} />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Project photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={close}
          >
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25">
              <X size={22} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:left-6">
              <ChevronLeft size={24} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:right-6">
              <ChevronRight size={24} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={p.gallery[active]}
                alt={`${p.label} photo ${active + 1}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full rounded-xl object-contain"
              />
            </AnimatePresence>
            <p className="absolute bottom-5 text-xs text-white/70">{active + 1} / {count}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- back link ---------- */
function Back() {
  return (
    <section className="bg-white py-12">
      <Reveal className="text-center">
        <Link href="/projects" className="btn-dark">
          <ArrowLeft size={14} /> Back to All Projects
        </Link>
      </Reveal>
    </section>
  );
}

export default function ProjectDetails({ project }) {
  return (
    <>
      <Hero p={project} />
      <Stats p={project} />
      <About p={project} />
      <Gallery p={project} />
      <Back />
    </>
  );
}
