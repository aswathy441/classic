"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { testimonials } from "@/lib/data";

export default function Testimonials({ reviews }) {
  const items = reviews?.length ? reviews : testimonials;

  return (
    <section className="relative overflow-hidden bg-charcoal py-16 text-white md:py-24">
      <SafeImage src="/images/why-choose-bg.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full opacity-40" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="container-x relative text-center">
        <Reveal><SectionLabel light center>What Our Clients Say</SectionLabel></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto max-w-2xl text-2xl font-semibold leading-snug md:text-4xl">
            Building Trust and Excellence Across Every Kitchen Renovation Project
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 text-left md:grid-cols-2">
          {items.map((t, i) => (
            <motion.figure
              key={t.name + i}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="rounded-xl bg-white/90 p-6 text-ink backdrop-blur"
            >
              <div className="flex gap-1 text-gold" aria-label={`${t.rating ?? 5} out of 5 stars`}>
                {Array.from({ length: t.rating ?? 5 }).map((_, s) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.2 + s * 0.08, type: "spring", stiffness: 300 }}
                  >
                    <Star size={14} fill="currentColor" />
                  </motion.span>
                ))}
              </div>

              <blockquote className="mt-4 line-clamp-4 text-sm leading-relaxed text-ink/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <SafeImage src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-ink/60">{t.role}</p>
                  </div>
                </div>
                <Quote size={28} className="text-ink/80" fill="currentColor" />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}