"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { contact } from "@/lib/contact-data";
import { LAST_UPDATED } from "@/lib/legal-data";

const ease = [0.22, 1, 0.36, 1];
const slugId = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ---------- compact hero: same charcoal + curtain-pleat look as the CTA band ---------- */
function Hero({ page }) {
  let n = 0;
  return (
    <section className="relative flex min-h-[300px] items-end overflow-hidden bg-charcoal pb-12 pt-20 md:min-h-[360px] md:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />

      <div className="container-x relative">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-4 flex items-center gap-2 text-xs text-white/75"
        >
          <Link href="/" className="transition hover:text-white">Home</Link>
          <span className="h-px w-4 bg-white/60" />
          <span className="text-white">{page.title}</span>
        </motion.nav>

        <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[3.4rem]">
          {page.heroLines.map((line) => (
            <span key={line} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + n++ * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-4 max-w-md text-sm leading-snug text-white/80 md:text-base"
        >
          {page.summary}
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- body: contents list + numbered clauses ---------- */
function Body({ page, other }) {
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="text-sm font-semibold">Contents</h2>
            <ol className="mt-4 space-y-2.5 text-[13px]">
              {page.sections.map((s, i) => (
                <li key={s.heading} className="flex gap-2.5">
                  <span className="w-5 shrink-0 text-ink/40">{i + 1}.</span>
                  <a href={`#${slugId(s.heading)}`} className="text-ink/70 transition hover:text-brand">{s.heading}</a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="rounded-2xl bg-white p-6 shadow-md sm:p-9 md:p-12">
          <p className="text-xs text-ink/50">Last updated: {LAST_UPDATED}</p>
          <p className="mt-4 text-base leading-relaxed text-ink/80 md:text-lg md:leading-relaxed">{page.intro}</p>

          {page.sections.map((s, i) => (
            <Reveal key={s.heading} className="mt-10 border-t border-black/10 pt-8">
              <h2 id={slugId(s.heading)} className="scroll-mt-24 text-xl font-semibold leading-tight md:text-2xl">
                <span className="mr-2 text-gold">{i + 1}.</span>{s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-4 max-w-3xl text-[15px] leading-[1.85] text-ink/70">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-4 max-w-3xl space-y-2.5 border-l-2 border-gold/60 pl-5">
                  {s.list.map((li) => (
                    <li key={li} className="text-[15px] leading-relaxed text-ink/75">{li}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          <Reveal className="mt-12 rounded-2xl bg-[#F5EDEA] p-6 md:p-8">
            <h2 className="text-lg font-semibold">Questions about this page?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Contact us and our team will be happy to help.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink/80">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                <span>{contact.address.join(" ")}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-brand" />
                <a href={`tel:${contact.phoneTel}`} className="transition hover:text-brand">{contact.phoneDisplay}</a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-dark">Contact us</Link>
              <Link href={`/${other.slug}`} className="inline-flex items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium transition hover:bg-peach">
                Read our {other.title}
              </Link>
            </div>
          </Reveal>
        </article>
      </div>
    </section>
  );
}

export default function LegalPage({ page, other }) {
  return (
    <>
      <Hero page={page} />
      <Body page={page} other={other} />
    </>
  );
}
