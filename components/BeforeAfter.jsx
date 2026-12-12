"use client";
import { useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SafeImage from "./SafeImage";
import { useEffect } from "react";

export default function BeforeAfter() {
  const box = useRef(null);
  const dragging = useRef(false);
  const inView = useInView(box, { once: true, margin: "-120px" });
  const [pos, setPos] = useState(100);

  useEffect(() => {
    if (!inView) return;
    const c = animate(100, 50, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setPos });
    return () => c.stop();
  }, [inView]);

  const move = (x) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal><SectionLabel center>Our Portfolio</SectionLabel></Reveal>
          <Reveal delay={0.1}><h2 className="text-3xl font-semibold md:text-4xl">Spaces Transformed with Care</h2></Reveal>
        </div>

        <Reveal delay={0.2} className="mt-10">
          <div
            ref={box}
            className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl bg-sand shadow-xl sm:aspect-[16/8]"
            style={{ touchAction: "pan-y" }}
            onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
            onPointerMove={(e) => dragging.current && move(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <SafeImage src="/images/after.webp" alt="After furnishing" className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <SafeImage src="/images/before.webp" alt="Before furnishing" className="h-full w-full" />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs text-white">Before</span>
            <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs text-white">After</span>

            <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
              <button
                role="slider"
                aria-label="Compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
                  if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
                }}
                className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg outline-none transition hover:scale-110 focus-visible:ring-2 focus-visible:ring-brand"
              >
                <ChevronLeft size={14} /><ChevronRight size={14} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
