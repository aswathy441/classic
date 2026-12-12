"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { serviceDetails } from "@/lib/services-data";

const ease = [0.22, 1, 0.36, 1];

/* ---------- quick jump chips ---------- */
function ServiceNav() {
  return (
    <div className="bg-white py-8">
      <div className="container-x flex flex-wrap justify-center gap-3">
        {serviceDetails.map((s, i) => (
          <motion.a
            key={s.id}
            href={`#${s.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
            whileHover={{ y: -4 }}
            className="group flex items-center gap-3 rounded-full border border-black/10 bg-cream/60 py-2 pl-2 pr-5 text-xs font-medium transition hover:border-brand hover:bg-white hover:text-brand md:text-sm"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-[11px] text-white">
              0{i + 1}
            </span>
            {s.short}
          </motion.a>
        ))}
      </div>
    </div>
  );
}

/* ---------- one service block ---------- */
function ServiceRow({ s, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["28px", "-28px"]);

  const reverse = i % 2 === 1; // image on the right
  const dark = i === 1;

  return (
    <section
      ref={ref}
      id={s.id}
      className={`relative overflow-hidden py-16 md:py-24 ${dark ? "bg-charcoal text-white" : i % 3 === 0 ? "bg-white" : "bg-[#F5EDEA]"}`}
    >
      {dark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
        </>
      )}

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* ----- images ----- */}
        <div className={`relative mx-auto w-full max-w-md pb-10 sm:max-w-lg lg:max-w-none ${reverse ? "lg:order-2" : "lg:order-1"}`}>
          {/* outlined big number */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease }}
            className={`pointer-events-none absolute -top-10 z-10 select-none text-[6rem] font-bold leading-none md:text-[8rem] ${reverse ? "right-2" : "left-2"}`}
            style={{
              color: "transparent",
              WebkitTextStroke: dark ? "1.5px rgba(255,255,255,0.35)" : "1.5px rgba(158,43,43,0.4)",
            }}
          >
            0{i + 1}
          </motion.span>

          {/* offset frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: reverse ? 20 : -20, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className={`absolute top-6 h-[88%] w-[78%] rounded-[2rem] border-2 ${dark ? "border-white/25" : "border-brand/40"} ${reverse ? "-right-3 sm:-right-5" : "-left-3 sm:-left-5"}`}
          />

          {/* main image with curtain reveal + parallax */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease }}
            className={`relative aspect-[4/5] w-[78%] overflow-hidden rounded-[2rem] bg-sand shadow-xl ${reverse ? "ml-auto" : ""}`}
          >
            <motion.div style={{ y: mainY }} className="absolute inset-x-0 -inset-y-[10%]">
              <SafeImage src={s.image} alt={s.title} className="h-full w-full" />
            </motion.div>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
              className={`absolute inset-0 bg-brand ${reverse ? "origin-left" : "origin-right"}`}
            />
          </motion.div>

          {/* small overlapping image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className={`absolute bottom-0 w-[44%] ${reverse ? "left-0" : "right-0"}`}
          >
            <motion.div
              style={{ y: smallY }}
              className={`floaty aspect-square overflow-hidden rounded-2xl border-4 bg-sand shadow-2xl ${dark ? "border-charcoal" : "border-white"}`}
            >
              <SafeImage src={s.image2} alt="" className="h-full w-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* ----- content ----- */}
        <div className={reverse ? "lg:order-1" : "lg:order-2"}>
          <Reveal><SectionLabel light={dark}>Service 0{i + 1}</SectionLabel></Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">{s.title}</h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className={`mt-5 max-w-xl text-sm leading-relaxed md:text-[15px] ${dark ? "text-white/70" : "text-ink/70"}`}>{s.text}</p>
          </Reveal>

          <ul className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
            {s.points.map((p, k) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: reverse ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: 0.25 + k * 0.1, ease }}
                className={`flex items-start gap-3 rounded-xl p-3 text-sm ${dark ? "bg-white/5 text-white/85" : "bg-white/70 text-ink/80"}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={12} />
                </span>
                {p}
              </motion.li>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <Link
              href="/contact"
              className={`shine group relative mt-9 inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pl-6 pr-2 text-sm font-medium transition ${dark ? "bg-white text-ink hover:bg-peach" : "bg-ink text-white hover:bg-brand"}`}
            >
              Enquire About This Service
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition group-hover:rotate-45 ${dark ? "bg-brand" : "bg-white/15"}`}>
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetails() {
  return (
    <>
      <ServiceNav />
      {serviceDetails.map((s, i) => (
        <ServiceRow key={s.id} s={s} i={i} />
      ))}
    </>
  );
}
