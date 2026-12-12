"use client";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { contact } from "@/lib/contact-data";

const ease = [0.22, 1, 0.36, 1];

export default function ContactMap() {
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;

  return (
    <>
      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <div className="text-center">
            <Reveal><SectionLabel center>Find Us</SectionLabel></Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl font-semibold md:text-4xl">Visit Our Showroom in Thrissur</h2>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease }}
            className="relative mt-12 overflow-hidden rounded-3xl bg-sand shadow-xl"
          >
            <iframe
              title="Classic Furnishing location on Google Maps"
              src={embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[26rem] w-full border-0 grayscale transition duration-700 hover:grayscale-0 md:h-[30rem]"
            />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="p-5 md:absolute md:left-6 md:top-6 md:w-80 md:rounded-2xl md:bg-white md:p-6 md:shadow-2xl"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold">Classic Furnishing</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/70">
                    {contact.address[0]} {contact.address[1]}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-dark !px-4 !py-2 !text-xs">
                  <Navigation size={13} /> Get Directions
                </a>
                <a href={`tel:${contact.phoneTel}`} className="inline-flex items-center gap-2 rounded-md border border-black/15 px-4 py-2 text-xs font-medium transition hover:border-brand hover:text-brand">
                  <Phone size={13} /> Call
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* closing call-to-action band */}
      <section className="relative overflow-hidden bg-charcoal py-14 text-white md:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/30 blur-[120px]" />
        <div className="container-x relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <Reveal x={-30} y={0}>
            <h2 className="max-w-lg text-2xl font-semibold leading-tight md:text-3xl">Prefer to talk? Call us and we will take it from there.</h2>
          </Reveal>
          <Reveal x={30} y={0}>
            <a
              href={`tel:${contact.phoneTel}`}
              className="shine group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-ink transition hover:bg-peach"
            >
              {contact.phoneDisplay}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition group-hover:rotate-12">
                <Phone size={15} />
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
