
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Ruler, Scissors, Sparkles, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import Counter from "./Counter";
import { stats } from "@/lib/data";
import { aboutStory, foundedYear } from "@/lib/about-data";

const features = [
  { icon: Ruler, title: "Made to Measure", text: "Every curtain and blind fitted to your exact space." },
  { icon: Scissors, title: "Expert Stitching", text: "Skilled tailoring with premium fabrics." },
  { icon: Sparkles, title: "Thoughtful Design", text: "Colours and textures that suit your style." },
  { icon: Wrench, title: "Clean Installation", text: "Fitted by our own trained team." },
];

const ease = [0.22, 1, 0.36, 1];

export default function AboutUs() {
  const years = new Date().getFullYear() - foundedYear;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const mainY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);

  return (
    <section
      ref={ref}
      id="about-us"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      {/* soft decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-peach/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sand/80 blur-3xl"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* ---------- Image composition ---------- */}
        <div className="relative mx-auto w-full max-w-md pb-10 pr-6 sm:max-w-lg sm:pr-10 lg:max-w-none">
          {/* offset frame draws in */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -20, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="absolute -left-3 top-5 h-[88%] w-[82%] rounded-[2rem] border-2 border-brand/40 sm:-left-5"
          />

          {/* main image – curtain wipe reveal + parallax */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease }}
            className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-sand shadow-xl"
          >
            <motion.div
              style={{ y: mainY }}
              className="absolute inset-x-0 -inset-y-[10%]"
            >
              <SafeImage
                src="/images/about.webp"
                alt="Elegant living room with a green plant"
                className="h-full w-full"
              />
            </motion.div>

            {/* brand-coloured curtain that slides away */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
              className="absolute inset-0 origin-right bg-brand"
            />
          </motion.div>

          {/* experience badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 14,
              delay: 0.9,
            }}
            className="absolute -top-4 right-4 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-brand text-center text-white shadow-xl sm:right-10 sm:h-32 sm:w-32"
          >
            <span className="text-3xl font-semibold leading-none sm:text-4xl">
              <Counter to={years} suffix="+" />
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-wider text-white/85">
              Years of
              <br />
              Experience
            </span>
          </motion.div>
        </div>

        {/* ---------- Content ---------- */}
        <div>
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl lg:text-[2.6rem]">
              Creating{" "}
              <span className="text-brand">Beautiful Spaces</span>{" "}
              with Thoughtful Furnishing Solutions
            </h2>
          </Reveal>

          <div className="mt-6 max-w-xl space-y-4">
            {aboutStory.map((para, i) => (
              <Reveal key={i} delay={0.15 + i * 0.1}>
                <p className="text-sm leading-relaxed text-ink/70 md:text-[15px]">{para}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: 0.15 * i, ease }}
                whileHover={{ y: -6 }}
                className="group flex gap-4 rounded-xl border border-black/5 bg-cream/60 p-4 transition-shadow hover:shadow-lg"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand transition group-hover:bg-brand group-hover:text-white">
                  <f.icon size={20} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{f.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink/60">
                    {f.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 grid grid-cols-3 divide-x divide-black/10 rounded-2xl bg-charcoal py-5 text-white"
          >
            {stats.map((s) => (
              <div key={s.label} className="px-3 text-center sm:px-5">
                <p className="text-2xl font-semibold sm:text-3xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[10px] leading-snug text-white/60 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
