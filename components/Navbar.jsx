"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, services } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isActive = (href) => href === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_24px_rgba(0,0,0,0.08)]" : ""}`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="Classic Furnishing home"><Logo /></Link>

        <nav className="hidden items-center gap-9 text-[13px] md:flex" aria-label="Main">
          {navLinks.map((l) =>
            l.dropdown ? (
              <div key={l.label} className="group relative">
                <Link href={l.href} className="flex items-center gap-1 py-5 transition hover:text-brand">
                  {l.label}
                  <ChevronDown size={14} className="transition group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {services.map((s) => (
<<<<<<< HEAD
                    <Link key={s.title} href={`/services#${s.id}`} className="block rounded-lg px-3 py-2 text-xs text-ink/80 transition hover:bg-peach hover:text-brand">
=======
                    <Link key={s.title} href="/#services" className="block rounded-lg px-3 py-2 text-xs text-ink/80 transition hover:bg-peach hover:text-brand">
>>>>>>> 24d5d2c54cce288b3b37b246af5aa4f4f78ad482
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={l.label} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={`relative py-5 transition hover:text-brand after:absolute after:bottom-3.5 after:left-0 after:h-px after:bg-brand after:transition-all hover:after:w-full ${isActive(l.href) ? "text-brand after:w-full" : "after:w-0"}`}>
                {l.label}
              </Link>
            )
          )}
        </nav>

<<<<<<< HEAD
        <Link href="/contact" className="btn-dark hidden md:inline-flex">Let&apos;s Talk With Us</Link>
=======
        <a href="#contact" className="btn-dark hidden md:inline-flex">Let&apos;s Talk With Us</a>
>>>>>>> 24d5d2c54cce288b3b37b246af5aa4f4f78ad482

        <button className="rounded-md p-2 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "calc(100vh - 4rem)", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white md:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.label} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.06 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className={`block border-b border-black/5 py-4 text-lg ${isActive(l.href) ? "text-brand" : ""}`}>{l.label}</Link>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="pt-6">
<<<<<<< HEAD
                <Link href="/contact" onClick={() => setOpen(false)} className="btn-dark w-full justify-center py-3">Let&apos;s Talk With Us</Link>
=======
                <a href="#contact" onClick={() => setOpen(false)} className="btn-dark w-full justify-center py-3">Let&apos;s Talk With Us</a>
>>>>>>> 24d5d2c54cce288b3b37b246af5aa4f4f78ad482
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}