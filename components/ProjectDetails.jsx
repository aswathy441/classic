
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Home,
  Instagram,
  Phone,
  X,
  ZoomIn,
} from "lucide-react";

import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { allProjects, reelEmbedUrl, reelUrl } from "@/lib/projects-data";
import { contact } from "@/lib/contact-data";

const ease = [0.22, 1, 0.36, 1];

/* Instagram Reel */
function CleanReel({ p }) {
  return (
    <div className="[--k:1] md:[--k:1.15]">
      <div
        className="relative mx-auto overflow-hidden rounded-[1.75rem] bg-black shadow-2xl ring-8 ring-white"
        style={{
          width: "calc(252px * var(--k))",
          height: "calc(446px * var(--k))",
        }}
      >
        <iframe
          src={reelEmbedUrl(p.reel)}
          title={`${p.name} project reel`}
          loading="lazy"
          scrolling="no"
          allow="encrypted-media; picture-in-picture; autoplay"
          allowFullScreen
          style={{
            position: "absolute",
            top: "calc(-55px * var(--k))",
            left: "calc(-54px * var(--k))",
            width: "calc(360px * var(--k))",
            height: "calc(800px * var(--k))",
            maxWidth: "none",
            border: 0,
          }}
        />
      </div>
    </div>
  );
}

/* Clickable Project Image */
function ProjectPhoto({ src, alt, onClick, className = "" }) {
  if (!src) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${alt}`}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-sand text-left ${className}`}
    >
      <SafeImage
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />

      <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
          <ZoomIn size={22} />
        </span>
      </span>
    </button>
  );
}

/* Full Screen Image Popup */
function ImageLightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image"
        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-110"
      >
        <X size={23} />
      </button>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative flex max-h-[90vh] max-w-6xl items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
        />
      </motion.div>
    </motion.div>
  );
}

export default function ProjectDetails({ project: p }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const Icon = p.category === "Commercial" ? Building2 : Home;
  const words = p.name.split(" ");
  const more = allProjects.filter((o) => o.id !== p.id).slice(0, 3);
  const phone = contact.phoneTel;

  // ONLY gallery images are used here.
  // Cover image will NOT appear beside the Instagram Reel.
  const projectImages = (p.gallery || []).filter(Boolean);

  const hasReel = Boolean(p.reel);

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[55vh] min-h-[400px] items-center overflow-hidden bg-charcoal md:h-[460px]">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
        >
          <SafeImage
            src={p.cover || "/images/hero.webp"}
            alt={`${p.name} – ${p.category.toLowerCase()} furnishing project by Classic Furnishing`}
            loading="eager"
            className="h-full w-full"
          />
        </motion.div>

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.2) 80%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1312px] px-6 md:px-[10.5%]">
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>

            <span className="h-px w-4 bg-white/60" />

            <Link href="/projects" className="transition hover:text-white">
              Projects
            </Link>

            <span className="h-px w-4 bg-white/60" />

            <span className="text-white">{p.name}</span>
          </motion.nav>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
            {words.map((w, i) => (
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
                    ease,
                  }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur-md"
          >
            <Icon size={13} /> {p.category} Project
          </motion.span>
        </div>
      </section>

      {/* PROJECT MEDIA + DETAILS */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <div
            className={`grid items-center gap-12 ${
              hasReel ? "lg:grid-cols-[1fr_1fr]" : "lg:grid-cols-1"
            }`}
          >
            {/* INSTAGRAM REEL ONLY */}
            {hasReel && (
              <Reveal className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-10 -z-0 rounded-full bg-peach/70 blur-[70px]"
                />

                <div className="relative flex items-center justify-center">
                  <CleanReel p={p} />
                </div>
              </Reveal>
            )}

            {/* PROJECT DETAILS */}
            <div>
              <Reveal>
                <SectionLabel>Project Details</SectionLabel>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
                  {p.name}
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
                  {p.description ||
                    `A ${p.category.toLowerCase()} project furnished by Classic Furnishing, Thrissur.`}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <dl className="mt-8 grid max-w-md grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-cream p-4">
                    <dt className="text-[11px] text-ink/50">Category</dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm font-semibold">
                      <Icon size={15} className="text-brand" />
                      {p.category}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-cream p-4">
                    <dt className="text-[11px] text-ink/50">Furnished by</dt>
                    <dd className="mt-1 text-sm font-semibold">
                      Classic Furnishing
                    </dd>
                  </div>
                </dl>
              </Reveal>

              {p.work?.length > 0 && (
                <Reveal delay={0.35}>
                  <h3 className="mt-8 text-sm font-semibold">
                    Work we did
                  </h3>

                  <ul className="mt-3 grid max-w-md gap-2 sm:grid-cols-2">
                    {p.work.map((w) => (
                      <li
                        key={w}
                        className="flex items-center gap-2 text-sm text-ink/80"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                          <Check size={12} />
                        </span>
                        {w}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              <Reveal delay={0.4}>
                <div className="mt-10 flex flex-wrap gap-3">
                  {hasReel && (
                    <a
                      href={reelUrl(p.reel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-dark !rounded-full !px-6 !py-3"
                    >
                      <Instagram size={15} />
                      Watch on Instagram
                    </a>
                  )}

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-medium transition hover:border-brand hover:text-brand"
                  >
                    <Phone size={15} />
                    Enquire About a Similar Project
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY - ALL IMAGES */}
      {projectImages.length > 0 && (
        <section className="bg-cream py-16 md:py-24">
          <div className="container-x">
            <div className="text-center">
              <Reveal>
                <SectionLabel center>Gallery</SectionLabel>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="text-3xl font-semibold md:text-4xl">
                  Project Gallery
                </h2>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {projectImages.map((src, i) => (
                <motion.div
                  key={`${src}-${i}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.7,
                    delay: (i % 3) * 0.1,
                    ease,
                  }}
                >
                  <ProjectPhoto
                    src={src}
                    alt={`${p.name} photo ${i + 1}`}
                    onClick={() =>
                      setSelectedImage({
                        src,
                        alt: `${p.name} photo ${i + 1}`,
                      })
                    }
                    className="aspect-[4/5] shadow-xl"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MORE PROJECTS */}
      {more.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="container-x">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <Reveal>
                  <SectionLabel>More Projects</SectionLabel>
                </Reveal>

                <Reveal delay={0.1}>
                  <h2 className="text-3xl font-semibold md:text-4xl">
                    Explore Other Spaces
                  </h2>
                </Reveal>
              </div>

              <Reveal delay={0.2}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-brand"
                >
                  <ArrowLeft size={15} />
                  All Projects
                </Link>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {more.map((o, i) => (
                <Reveal key={o.id} delay={i * 0.1}>
                  <Link
                    href={`/projects/${o.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl bg-cream p-5 transition hover:-translate-y-1 hover:bg-peach hover:shadow-lg"
                  >
                    <span>
                      <span className="block text-[11px] text-ink/50">
                        {o.category}
                      </span>

                      <span className="mt-1 block text-sm font-semibold leading-snug">
                        {o.name}
                      </span>
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white transition group-hover:bg-brand group-hover:text-white">
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING CALL */}
      <section className="relative overflow-hidden bg-charcoal py-14 text-white md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/30 blur-[120px]"
        />

        <div className="container-x relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <Reveal x={-30} y={0}>
            <h2 className="max-w-lg text-2xl font-semibold leading-tight md:text-3xl">
              Planning a similar space? Let us furnish it for you.
            </h2>
          </Reveal>

          <Reveal x={30} y={0}>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-peach"
            >
              <Phone size={15} />
              {contact.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <ImageLightbox
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
