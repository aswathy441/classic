"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone, Ruler, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { contact, enquiryTypes } from "@/lib/contact-data";

const ease = [0.22, 1, 0.36, 1];

const WhatsAppIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.92 11.92 0 0 0 5.78 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.46-8.42ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.88 9.88 0 0 1 2.9 7.02c-.01 5.47-4.46 9.92-9.94 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

/* ---------- left: dark details panel ---------- */
function DetailsPanel() {
  const items = [
    {
      icon: <MapPin size={20} />,
      title: "Visit Our Showroom",
      body: (
        <>
          {contact.address[0]}
          <br />
          {contact.address[1]}
        </>
      ),
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`,
      external: true,
    },
    {
      icon: <Phone size={20} />,
      title: "Call Us",
      body: contact.phoneDisplay,
      href: `tel:${contact.phoneTel}`,
    },
    {
      icon: <WhatsAppIcon />,
      title: "WhatsApp",
      body: "Chat with our team",
      href: `https://wa.me/${contact.whatsapp}`,
      external: true,
    },
    {
      icon: <Ruler size={20} />,
      title: "Site Visit",
      body: "Our team visits your space and plans with you.",
    },
  ];

  return (
    <div className="relative flex flex-col overflow-hidden bg-charcoal p-8 text-white md:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 46px)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-[110px]" />
      <div aria-hidden="true" className="floaty pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-gold/20 blur-[90px]" />

      <div className="relative">
        <Reveal><SectionLabel light>Contact Details</SectionLabel></Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-sm text-3xl font-semibold leading-tight md:text-4xl">We would love to hear from you</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            Curtains, blinds, flooring or a full interior, share your idea and we will guide you from the first sketch to the final installation.
          </p>
        </Reveal>

        <ul className="mt-9 space-y-3">
          {items.map((it, i) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition duration-300 group-hover:rotate-[360deg] group-hover:bg-brand">
                  {it.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-white/55">{it.title}</span>
                  <span className="mt-0.5 block text-sm font-medium leading-snug">{it.body}</span>
                </span>
                {it.href && (
                  <ArrowUpRight size={16} className="shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                )}
              </>
            );
            const cls = "group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.09]";
            return (
              <motion.li
                key={it.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease }}
              >
                {it.href ? (
                  <a href={it.href} {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ---------- floating-label field ---------- */
const fieldBase =
  "peer w-full rounded-xl border bg-cream/60 px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition focus:bg-white";
const labelBase =
  "pointer-events-none absolute left-4 top-4 text-sm text-ink/50 transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";

function Field({ id, label, error, multiline = false, ...props }) {
  const border = error ? "border-brand" : "border-black/10 focus:border-brand";
  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea id={id} rows={4} placeholder=" " className={`${fieldBase} resize-none ${border}`} {...props} />
        ) : (
          <input id={id} placeholder=" " className={`${fieldBase} ${border}`} {...props} />
        )}
        <label htmlFor={id} className={`${labelBase} ${error ? "text-brand" : "peer-focus:text-brand"}`}>
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-[11px] text-brand"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- right: enquiry form ---------- */
function EnquiryForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [type, setType] = useState(enquiryTypes[0]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (form.phone.replace(/\D/g, "").length < 10) er.phone = "Please enter a valid phone number";
    setErrors(er);
    if (Object.keys(er).length) return;

    // The enquiry opens in WhatsApp, pre-filled, so it reaches the team instantly.
    const text =
      `Hello Classic Furnishing,\n\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nEnquiry: ${type}` +
      (form.message.trim() ? `\nMessage: ${form.message.trim()}` : "");
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const reset = () => {
    setForm({ name: "", phone: "", message: "" });
    setType(enquiryTypes[0]);
    setErrors({});
    setSent(false);
  };

  return (
    <div className="bg-white p-8 md:p-12">
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease }}
          >
            <Reveal><SectionLabel>Send an Enquiry</SectionLabel></Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl font-semibold leading-tight md:text-4xl">Tell us about your project</h2>
            </Reveal>

            <div className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Reveal delay={0.15}>
                  <Field id="c-name" label="Your name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                </Reveal>
                <Reveal delay={0.2}>
                  <Field id="c-phone" label="Phone number" type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" />
                </Reveal>
              </div>

              <Reveal delay={0.25}>
                <p className="mb-2.5 text-xs text-ink/60">I am interested in</p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Enquiry type">
                  {enquiryTypes.map((t) => {
                    const on = t === type;
                    return (
                      <motion.button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setType(t)}
                        whileTap={{ scale: 0.95 }}
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition ${on ? "border-ink bg-ink text-white" : "border-black/10 bg-cream/60 text-ink/70 hover:border-brand hover:text-brand"}`}
                      >
                        {t}
                      </motion.button>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <Field id="c-message" label="Tell us a little about your space (optional)" multiline value={form.message} onChange={set("message")} />
              </Reveal>
            </div>

            <Reveal delay={0.35}>
              <button
                type="submit"
                className="shine group relative mt-7 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-white transition hover:bg-brand sm:w-auto"
              >
                Send Enquiry
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                  <Send size={15} />
                </span>
              </button>
              <p className="mt-3 text-[11px] text-ink/50">Your enquiry opens in WhatsApp so our team can reply to you directly.</p>
            </Reveal>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex min-h-[26rem] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white"
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.4, ease }} />
              </svg>
            </motion.div>
            <h3 className="mt-6 text-2xl font-semibold">Thank you, {form.name.trim().split(" ")[0]}!</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/70">
              Your enquiry is ready in WhatsApp. Press send there and our team will get back to you shortly.
            </p>
            <button type="button" onClick={reset} className="btn-dark mt-7">Send Another Enquiry</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactSection() {
  return (
    <section className="relative z-10 -mt-16 pb-16 md:-mt-20 md:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease }}
          className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-[0.9fr_1.1fr]"
        >
          <DetailsPanel />
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
}
