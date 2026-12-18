"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import { articles } from "@/lib/articles-data";
import { contact } from "@/lib/contact-data";

const ease = [0.22, 1, 0.36, 1];
const slugId = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ---------- hero (same style as project / services pages) ---------- */
function Hero({ a }) {
  const words = a.title.split(" ");
  return (
    <section className="relative flex h-[65vh] min-h-[440px] items-end overflow-hidden bg-charcoal md:h-[520px]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <SafeImage src={a.image} alt={a.title} loading="eager" className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

      <div className="container-x relative pb-12 md:pb-16">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/75"
        >
          <Link href="/" className="transition hover:text-white">Home</Link>
          <span className="h-px w-4 bg-white/60" />
          <Link href="/#articles" className="transition hover:text-white">Articles</Link>
          <span className="h-px w-4 bg-white/60" />
          <span className="text-white">{a.category}</span>
        </motion.nav>

        <h1 className="max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-5 flex items-center gap-2 text-sm text-white/85"
        >
          <Clock size={15} /> {a.readTime} min read
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- article body + sidebar ---------- */
function Body({ a }) {
  const others = articles.filter((x) => x.slug !== a.slug);
  const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi, I read "${a.title}" and would like some advice.`
  )}`;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
        <article className="max-w-2xl">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/80 md:text-xl md:leading-relaxed">{a.intro}</p>
          </Reveal>

          {a.sections.map((s) => (
            <Reveal key={s.heading} className="mt-12">
              <h2 id={slugId(s.heading)} className="scroll-mt-24 text-2xl font-semibold leading-tight md:text-[1.7rem]">
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-[15px] leading-[1.85] text-ink/70">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-3 border-l-2 border-gold/60 pl-5">
                  {s.list.map((li) => (
                    <li key={li} className="text-[15px] leading-relaxed text-ink/80">{li}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          <Reveal className="mt-14">
            <Link href="/#articles" className="inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition hover:text-brand">
              <ArrowLeft size={14} /> Back to all articles
            </Link>
          </Reveal>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {a.sections.length > 2 && (
            <div className="rounded-2xl bg-[#F5EDEA] p-6">
              <h3 className="text-sm font-semibold">In this article</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {a.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugId(s.heading)}`} className="text-ink/70 transition hover:text-brand">{s.heading}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl bg-charcoal p-6 text-white">
            <h3 className="text-lg font-semibold leading-snug">Need help choosing for your home?</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Talk to our team about fabrics, blinds and flooring for your space.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="shine group relative mt-5 inline-flex items-center gap-2 overflow-hidden rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-peach"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
            <Link href="/contact" className="mt-3 block text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline">
              Or send an enquiry
            </Link>
          </div>
        </aside>
      </div>

      {/* more articles */}
      <div className="container-x mt-20 md:mt-28">
        <Reveal><h2 className="text-2xl font-semibold md:text-3xl">Keep reading</h2></Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {others.map((o, i) => (
            <motion.div
              key={o.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
            >
              <Link href={`/articles/${o.slug}`} className="group flex h-full overflow-hidden rounded-xl bg-cream shadow-md transition-shadow hover:shadow-xl">
                <div className="w-2/5 shrink-0 overflow-hidden">
                  <SafeImage src={o.image} alt={o.title} className="h-full min-h-[10rem] w-full transition duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <h3 className="text-sm font-semibold leading-snug">{o.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink/60">{o.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand">
                    Read More <ArrowRight size={12} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ArticleDetails({ article }) {
  return (
    <>
      <Hero a={article} />
      <Body a={article} />
    </>
  );
}
