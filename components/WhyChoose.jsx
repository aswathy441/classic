"use client";
import { motion } from "framer-motion";
import { Award, Ruler } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { whyCards } from "@/lib/data";

const icons = { ruler: Ruler, award: Award };

export default function WhyChoose() {
  return (
     <section id="services" className="bg-[#F5EDEA] py-16 md:py-24">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[420px]">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute left-0 top-0 h-[75%] w-[62%] overflow-hidden rounded-xl shadow-lg">
            <SafeImage src="/images/why-1.webp" alt="Custom kitchen cabinetry" className="h-full w-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50, y: 30 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="floaty absolute bottom-0 right-0 h-[62%] w-[58%] overflow-hidden rounded-xl border-4 border-cream shadow-xl">
            <SafeImage src="/images/why-2.webp" alt="Modern interior detail" className="h-full w-full" />
          </motion.div>
        </div>

        <div>
          <Reveal><SectionLabel>Why Choose Us</SectionLabel></Reveal>
          <Reveal delay={0.1}><h2 className="max-w-sm text-3xl font-semibold leading-tight md:text-4xl">Your Partner for Complete Interior Furnishing</h2></Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
              A reliable team for all your furnishing needs, combining thoughtful design, quality materials and skilled workmanship.
            </p>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {whyCards.map((c, i) => {
              const Icon = icons[c.icon];
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="rounded-xl bg-peach p-5"
                >
                  <motion.span whileHover={{ rotate: 12, scale: 1.1 }} className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white/60 text-brand">
                    <Icon size={20} />
                  </motion.span>
                  <h3 className="text-sm font-semibold">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/60">{c.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
