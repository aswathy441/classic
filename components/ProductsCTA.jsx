"use client";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { contact } from "@/lib/contact-data";

export default function ProductsCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-16 text-white md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/30 blur-[120px]" />
      <div className="container-x relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
        <div>
          <Reveal x={-30} y={0}>
            <h2 className="max-w-lg text-2xl font-semibold leading-tight md:text-3xl">
              Not sure what suits your home? Let us help you choose.
            </h2>
          </Reveal>
          <Reveal x={-30} y={0} delay={0.1}>
            <p className="mt-3 max-w-md text-sm text-white/65">
              Tell us about your space and our team will suggest the right products, colours and sizes.
            </p>
          </Reveal>
        </div>
        <Reveal x={30} y={0} className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-dark !bg-white !text-ink hover:!bg-peach">
            Send an Enquiry <ArrowRight size={14} />
          </Link>
          <a
            href={`tel:${contact.phoneTel}`}
            className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-medium transition hover:border-white hover:bg-white/10"
          >
            <Phone size={14} /> {contact.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
