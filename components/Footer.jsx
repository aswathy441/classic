"use client";

import Link from "next/link";
import { Facebook, Instagram, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import Logo from "./Logo";
import { aboutText, footerServices, quickLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1B1B1B] text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">

        {/* Company Info */}
        <Reveal>
          <Logo light />

          <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/60">
            {aboutText}
          </p>

          <div className="mt-5 flex gap-3">
  {[
    { Icon: Facebook, label: "Facebook", href: "#" },
    {
      Icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/classic.furnishings.kerala/",
    },
  ].map(({ Icon, label, href }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-brand"
    >
      <Icon size={14} />
    </a>
  ))}
</div>
        </Reveal>

        {/* Quick Links */}
        <Reveal delay={0.1}>
          <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>

          <ul className="space-y-2.5 text-xs text-white/60">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="transition hover:pl-1 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Services */}
        <Reveal delay={0.2}>
          <h3 className="mb-4 text-sm font-semibold">Services</h3>

          <ul className="space-y-2.5 text-xs text-white/60">
            {footerServices.map((s) => (
              <li key={s}>
                <Link
                  href="/#services"
                  className="transition hover:pl-1 hover:text-white"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Contact */}
        <Reveal delay={0.3}>
          <h3 className="mb-4 text-sm font-semibold">Contact</h3>

          <ul className="space-y-3 text-xs text-white/60">

            {/* Address */}
            <li className="flex gap-2">
              <MapPin
                size={14}
                className="mt-0.5 shrink-0"
              />
              <span>
                Paramekkavu Devaswom Buildings, Palace Rd,
                Keerankulangara, Thrissur, Keralam 680001
              </span>
            </li>

            {/* WhatsApp */}
            <li>
              <a
                href="https://wa.me/919072315353"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="shrink-0 text-[#25D366]"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.92 11.92 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.46-8.42ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.88 9.88 0 0 1 2.9 7.02c-.01 5.47-4.46 9.92-9.94 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                </svg>

                090723 15353
              </a>
            </li>

          </ul>
        </Reveal>
      </div>
             {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:gap-6">

          <p>
            © {new Date().getFullYear()} Classic Furnishing. All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link href="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
          </div>

          <p>
            Powered by{" "}
            <a
              href="https://webdesignthrissur.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/70 transition hover:text-white"
            >
              WebZign Solutions
            </a>
          </p>

        </div>
      </div>
    </footer>
  );
}
