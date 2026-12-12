"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { products } from "@/lib/products-data";

const ease = [0.22, 1, 0.36, 1];

/*
  Mouse devices: hover a card to see the description, tags and Enquire button.
  Touch screens: the same reveal plays when the card scrolls into the middle of the screen.
  (Every Tailwind class is written out in full so Tailwind generates it.)
*/
const ZOOM =
  "transition duration-[900ms] [@media(hover:hover)]:group-hover:scale-110 [@media(hover:none)]:group-data-[active=true]:scale-110";
const FADE =
  "opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:opacity-100";
const OPEN =
  "grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:grid-rows-[1fr] [@media(hover:none)]:group-data-[active=true]:opacity-100";
const ARROW =
  "-translate-y-3 opacity-0 transition duration-500 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:rotate-45 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[active=true]:translate-y-0 [@media(hover:none)]:group-data-[active=true]:rotate-45 [@media(hover:none)]:group-data-[active=true]:opacity-100";

// Photo with graceful fallbacks: tries the given file, then a .webp version of it,
// then shows a clean placeholder so the layout never breaks.
function ProductImage({ src, name, className = "" }) {
  const list = src
    ? [...new Set([src, src.replace(/\.(png|jpe?g)$/i, ".webp")])]
    : [];
  const [i, setI] = useState(0);

  if (!list.length || i >= list.length) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-peach to-sand ${className}`}>
        <Sparkles size={40} className="text-brand/40" />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={list[i]}
      alt={name}
      loading="lazy"
      draggable={false}
      onError={() => setI((n) => n + 1)}
      className={`object-cover ${className}`}
    />
  );
}

function ProductCard({ p, i }) {
  const ref = useRef(null);
  const active = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const num = String(i + 1).padStart(2, "0");

  return (
    <motion.article
      ref={ref}
      id={p.slug}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease }}
      data-active={active}
      className="group relative h-[26rem] overflow-hidden rounded-2xl bg-sand shadow-sm md:h-[28rem]"
    >
      <ProductImage src={p.image} name={p.name} className={`h-full w-full ${ZOOM}`} />

      {/* readable gradient, turns brand-coloured on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className={`absolute inset-0 bg-gradient-to-t from-brand/90 via-black/55 to-black/20 ${FADE}`} />

      {/* number + arrow */}
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-ink">
        {num}
      </span>
      <span className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink ${ARROW}`}>
        <ArrowUpRight size={16} />
      </span>

      {/* name always visible, details open on hover */}
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="text-xl font-semibold leading-snug md:text-2xl">{p.name}</h3>
        <div className={OPEN}>
          <div className="overflow-hidden">
            <p className="mt-2 text-xs leading-relaxed text-white/85 md:text-[13px]">{p.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/40 px-3 py-1 text-[11px] text-white/90">
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-peach"
            >
              Enquire Now <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductsGrid() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Our Products</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mx-auto max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
              Everything to Finish Your Interiors
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-ink/70 md:text-sm">
              Choose from our range of home furnishing products. Hover over a product to see what is available, or tell us what you need and we will help you pick.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
