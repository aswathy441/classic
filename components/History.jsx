"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { history } from "@/lib/about-data";

export default function History() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="history" className="relative overflow-hidden bg-charcoal py-16 text-white md:py-24">
      {/* curtain-pleat texture, same as the home CTA section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />

      <div className="container-x relative">
        <div className="mx-auto max-w-xl text-center">
          <Reveal><SectionLabel light center>Our History</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">A Journey Stitched with Care</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              From two staff in 2001 to a team of more than a hundred, every year has been about better craft and happier homes.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative mx-auto mt-14 max-w-4xl">
          {/* vertical line: left on mobile, centre on desktop */}
          <span className="absolute bottom-0 left-[13px] top-0 w-px bg-white/15 md:left-1/2 md:-translate-x-1/2" />
          <motion.span
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-[13px] top-0 w-px origin-top bg-brand md:left-1/2 md:-translate-x-1/2"
          />

          {history.map((h, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={h.year}
                initial={{ opacity: 0, x: left ? -40 : 40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative pb-12 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-brand bg-charcoal md:left-1/2 md:-translate-x-1/2">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </span>

                <div className={left ? "md:col-start-1 md:text-right" : "md:col-start-2"}>
                  <p className="text-4xl font-semibold text-brand md:text-5xl">{h.year}</p>
                  <h3 className="mt-2 text-base font-medium">{h.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed text-white/60 ${left ? "md:ml-auto" : ""} max-w-sm`}>{h.text}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
