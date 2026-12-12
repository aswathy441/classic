"use client";
import { motion, useReducedMotion } from "framer-motion";
import { products } from "@/lib/products-data";

// Slow scrolling strip of product names between the hero and the grid.
export default function ProductsMarquee() {
  const reduce = useReducedMotion();
  const row = [...products, ...products]; // repeated so the loop has no gap
  return (
    <div className="overflow-hidden bg-charcoal py-4 text-white" aria-hidden="true">
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row.map((p, i) => (
          <span key={i} className="flex items-center gap-8 text-sm font-medium tracking-wide text-white/80">
            {p.name}
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
