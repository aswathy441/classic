"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal><SectionLabel>Our Projects</SectionLabel></Reveal>
            <Reveal delay={0.1}>
              <h2 className="max-w-md text-3xl font-semibold leading-tight md:text-4xl">
                A Closer Look at Our Furnishing Projects
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="md:max-w-xs">
            <p className="text-xs leading-relaxed text-ink/70">
              Where vision meets skilled craftsmanship. Browse our portfolio gallery to see real home makeovers that transform spaces into modern living perfection.
            </p>
            <Link href="/projects" className="btn-dark mt-4">View All Projects</Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href="#projects"
                className="group relative block h-72 overflow-hidden rounded-2xl sm:h-80 md:h-[26rem]"
              >
                <SafeImage
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition group-hover:from-brand/70" />
                <h3 className="absolute inset-x-0 bottom-6 px-3 text-center text-sm font-medium text-white transition duration-500 group-hover:-translate-y-2 md:text-base">
                  {p.title}
                </h3>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
