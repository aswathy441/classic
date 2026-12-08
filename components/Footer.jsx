"use client";
import { Facebook, Instagram, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import Logo from "./Logo";
import { aboutText, footerServices, quickLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1B1B1B] text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">
        <Reveal>
          <Logo light />
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/60">{aboutText}</p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label={i ? "Instagram" : "Facebook"} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-brand">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
          <ul className="space-y-2.5 text-xs text-white/60">
            {quickLinks.map((l) => (
              <li key={l}><a href={{ "Home": "#home", "About us": "#about", "Services": "#services", "Projects": "#projects", "Contact": "#contact" }[l]} className="transition hover:pl-1 hover:text-white">{l}</a></li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-4 text-sm font-semibold">Services</h3>
          <ul className="space-y-2.5 text-xs text-white/60">
            {footerServices.map((s) => (
              <li key={s}><a href="#services" className="transition hover:pl-1 hover:text-white">{s}</a></li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <h3 className="mb-4 text-sm font-semibold">Contact</h3>
          <ul className="space-y-3 text-xs text-white/60">
            <li className="flex gap-2"><MapPin size={14} className="mt-0.5 shrink-0" />Paramekkavu Devaswom Buildings, Palace Rd, Keerankulangara, Thrissur, Keralam 680001</li>
            <li><a href="tel:09072315353" className="flex items-center gap-2 transition hover:text-white"><Phone size={14} />090723 15353</a></li>
          </ul>
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© Copyright Reserved by Classic Furnitures</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Terms &amp; Condition</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
