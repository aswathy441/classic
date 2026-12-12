"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";

const steps = [
  { title: "Consultation", text: "Tell us about your space, style and budget." },
  { title: "Design & stitching", text: "Fabrics, blinds and flooring made to your measurements." },
  { title: "Installation", text: "Fitted by our own team and finished with care." },
];

export default function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const lineScale = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-charcoal py-20 text-white md:py-28">
      {/* curtain-pleat texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.1] md:text-6xl">Let&apos;s Bring Your Interior Vision to Life</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
              From consultation to installation, we provide end to end furnishing solutions tailored to your space and style.
            </p>
          </Reveal>

          <ol className="relative mt-10 max-w-md space-y-7 pl-10">
            <span className="absolute left-[13px] top-2 h-[calc(100%-1rem)] w-px bg-white/15" />
            <motion.span style={{ scaleY: lineScale }} className="absolute left-[13px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-brand" />
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="absolute -left-10 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-brand bg-charcoal text-xs text-white">{i + 1}</span>
                <h3 className="text-base font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-white/60">{s.text}</p>
              </motion.li>
            ))}
          </ol>

          <Reveal delay={0.2}>
            <a href="#services" className="shine group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-ink transition hover:bg-peach">
              Explore Our Services
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand">
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 -inset-y-[10%]">
              <SafeImage src="/images/band.webp" alt="Finished bedroom interior" className="h-full w-full" />
            </motion.div>
          </div>

          <div className="absolute -bottom-8 -left-4 h-32 w-32 rounded-full bg-brand shadow-xl md:-left-10 md:h-36 md:w-36">
            <motion.svg viewBox="0 0 120 120" className="h-full w-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} aria-hidden="true">
              <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text fill="#fff" fontSize="10.5" letterSpacing="2.2">
                <textPath href="#circ">MADE TO MEASURE • INSTALLED BY EXPERTS •</textPath>
              </text>
            </motion.svg>
            <ArrowUpRight className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size={26} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
