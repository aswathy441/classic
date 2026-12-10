"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { team } from "@/lib/about-data";

export default function Team() {
  return (
    <section id="team" className="bg-[#F5EDEA] py-16 md:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-xl text-center">
          <Reveal><SectionLabel center>Our Team</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">The People Behind Every Beautiful Space</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Designers, tailors and installers working together so your furnishing looks right and lasts long.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <SafeImage
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              </div>
              <div className="p-4 text-center sm:p-5">
                <h3 className="text-sm font-semibold sm:text-base">{m.name}</h3>
                <p className="mt-1 text-xs text-ink/60">{m.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
