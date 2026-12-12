"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="bg-[#F5EDEA] py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Our Services</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-medium tracking-tight md:text-[2rem]">
              Furnishing Solutions for Every Space
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col overflow-hidden rounded-b-lg rounded-t-[4.5rem] bg-white shadow-sm"
            >
              {/* image with wavy bottom edge */}
              <div className="relative h-[260px] overflow-hidden">
                <SafeImage
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full transition duration-700 group-hover:scale-110"
                />
                <svg
                  className="absolute inset-x-0 -bottom-px h-10 w-full"
                  viewBox="0 0 400 40"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,14 C90,0 150,24 220,32 C300,42 360,30 400,26 L400,41 L0,41 Z"
                    fill="#ffffff"
                  />
                </svg>
              </div>

              {/* text */}
              <div className="flex flex-1 flex-col items-center px-6 pb-7 pt-5 text-center">
                <h3 className="max-w-[15rem] text-lg font-medium leading-snug">{s.title}</h3>
                <p className="mt-5 max-w-[16rem] text-[11px] capitalize leading-relaxed text-ink/80">
                  {s.text}
                </p>
                <Link
                  href={`/services#${s.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-medium transition hover:text-brand"
                >
                  Explore Service
                  <ArrowRight size={12} className="transition group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}