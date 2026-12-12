
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SafeImage from "./SafeImage";

const lines = ["Crafting Spaces,", "Building Trust."];

// Same layout, overlay and animation style as the home page Hero.
export default function AboutHero() {
  let n = 0;

  return (
    <section
      id="about-hero"
      className="relative flex h-[65vh] min-h-[440px] items-center overflow-hidden bg-charcoal md:h-[520px]"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <SafeImage
          src="/images/about-hero.webp"
          alt="Living room with floor-to-ceiling sheer curtains"
          loading="eager"
          className="h-full w-full"
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.8) 22%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 58%, rgba(0,0,0,0) 72%)",
          WebkitMaskImage:
            "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.78) 100%)",
          maskImage:
            "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1312px] px-6 md:px-[10.5%]">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-4 flex items-center gap-2 text-xs text-white/75"
        >
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <span className="h-px w-4 bg-white/60" />
          <span className="text-white">About Us</span>
        </motion.nav>

        <h1 className="max-w-[40rem] text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[3.4rem]">
          {lines.map((line) => (
            <span key={line} className="block">
              {line.split(" ").map((w) => {
                const i = n++;

                return (
                  <span
                    key={i}
                    className="mr-[0.25em] inline-block overflow-hidden align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.3 + i * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-4 max-w-[22rem] text-sm font-medium leading-snug text-white md:text-base"
        >
          Meet the people and the story behind Thrissur&apos;s trusted home furnishing studio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.7 }}
        >
          <Link
            href="/#services"
            className="shine group relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-lg bg-white px-5 py-3 text-xs font-medium text-ink shadow-sm md:text-sm"
          >
            Explore Our Services
            <ArrowRight
              size={14}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
