"use client";
import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { mission, range, vision } from "@/lib/about-data";

const ease = [0.22, 1, 0.36, 1];

export default function VisionMission() {
  return (
    <section id="vision-mission" className="relative overflow-hidden bg-[#F5EDEA] py-16 md:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-xl text-center">
          <Reveal><SectionLabel center>What Drives Us</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">Our Vision and Mission</h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          {/* Vision */}
          <motion.article
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-shadow hover:shadow-xl md:p-10"
          >
            <span className="absolute -right-4 -top-6 select-none text-[8rem] font-bold leading-none text-brand/[0.06]" aria-hidden="true">01</span>
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-peach text-brand transition duration-500 group-hover:rotate-[360deg] group-hover:bg-brand group-hover:text-white">
              <Eye size={26} />
            </span>
            <h3 className="relative mt-6 text-2xl font-semibold">Vision</h3>
            <span className="relative mt-3 block h-0.5 w-10 bg-brand transition-all duration-500 group-hover:w-24" />
            <p className="relative mt-5 text-sm leading-relaxed text-ink/70 md:text-[15px]">{vision}</p>
          </motion.article>

          {/* Mission */}
          <motion.article
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl bg-charcoal p-8 text-white shadow-sm transition-shadow hover:shadow-xl md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
            />
            <span className="absolute -right-4 -top-6 select-none text-[8rem] font-bold leading-none text-white/[0.06]" aria-hidden="true">02</span>
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white transition duration-500 group-hover:rotate-[360deg] group-hover:bg-brand">
              <Target size={26} />
            </span>
            <h3 className="relative mt-6 text-2xl font-semibold">Mission</h3>
            <span className="relative mt-3 block h-0.5 w-10 bg-brand transition-all duration-500 group-hover:w-24" />
            <p className="relative mt-5 text-sm leading-relaxed text-white/75 md:text-[15px]">{mission}</p>
          </motion.article>
        </div>

        {/* what we offer */}
        <div className="mt-14 text-center">
          <Reveal>
            <p className="text-sm font-semibold">What You Will Find With Us</p>
          </Reveal>
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {range.map((r, i) => (
              <motion.li
                key={r}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease }}
                whileHover={{ y: -3 }}
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
              >
                {r}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
