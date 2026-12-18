"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import { articles } from "@/lib/data";

export default function Articles() {
  return (
    <section id="articles" className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal><p className="mb-3 text-[11px] uppercase tracking-wider text-ink/60">Ideas &amp; Inspiration</p></Reveal>
            <Reveal delay={0.1}><h2 className="max-w-md text-3xl font-semibold leading-tight md:text-4xl">Ideas &amp; Inspiration for Beautiful Interiors</h2></Reveal>
          </div>
          <Reveal delay={0.2}>
            <a href="#" className="inline-block rounded-md bg-gold px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand">View All Articles</a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <motion.article
              key={a.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <SafeImage src={a.image} alt={a.title} className="h-48 w-full transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold leading-snug">{a.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink/60">{a.text}</p>
               <Link href={`/articles/${a.slug}`} className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-cream px-4 py-2 text-xs font-medium transition hover:bg-[#E3222E] hover:text-white">
                  Read More <ArrowRight size={12} className="transition group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
