
"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import Counter from "./Counter";
import { aboutText, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="services" className="bg-[#F7F5F2] py-16 md:py-24">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-md text-3xl font-semibold leading-tight md:text-4xl">
              Creating Beautiful Spaces with Thoughtful Furnishing Solutions
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">
              {aboutText}
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.3 + i * 0.12}>
                <p className="text-3xl font-semibold md:text-4xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 max-w-[7rem] text-xs text-ink/60">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="floaty mx-auto w-full max-w-lg"
        >
          <div className="blob aspect-[4/3] overflow-hidden bg-sand shadow-xl">
            <SafeImage
              src="/images/about-hero.webp"
              alt="Elegant living room with a green plant"
              className="h-full w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
