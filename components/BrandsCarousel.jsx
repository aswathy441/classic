
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../app/BrandsCarousel.module.css";

const BRANDS = [
  { name: "Sarom", logo: "/images/brands/SAROM.webp" },
  { name: "D'Decor", logo: "/images/brands/ddecor.webp" },
  { name: "KC Fabrics", logo: "/images/brands/kc_fabrics_transparent.webp" },
  { name: "GM Homes", logo: "/images/brands/gm_homes_transparent.webp" },
  { name: "Bellagio", logo: "/images/brands/bellagio_transparent.webp" },
  { name: "Excel Wallcoverings", logo: "/images/brands/excel.webp" },
  { name: "Adorn Blinds and Shades", logo: "/images/brands/adorn_transparent.webp" },
  { name: "Wonderfloor", logo: "/images/brands/wonderfloor_transparent.webp" },
  { name: "Welspun", logo: "/images/brands/WELSP.webp" },
];

export default function BrandsCarousel({
  eyebrow = "Our Brands",
  title = "Brands We Deal With",
  subtitle = "Trusted names in fine furniture and furnishings, chosen for their craftsmanship and lasting quality.",
  brands = BRANDS,
  interval = 2500,
}) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Move by one logo; wrap around at the ends
  const slide = (dir) => {
    const track = trackRef.current;
    if (!track) return;

    const item = track.querySelector("li");
    const step = item ? item.offsetWidth + 16 : 160;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (dir > 0 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  };

  // Auto-play (skipped if the visitor prefers reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (paused || reduce) return;

    const id = setInterval(() => slide(1), interval);

    return () => clearInterval(id);
  }, [paused, interval]);

  return (
    <section className={styles.section} aria-labelledby="brands-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {eyebrow}
          </p>

          <h2
            id="brands-heading"
            className="max-w-sm text-3xl font-semibold leading-tight text-white md:text-4xl md:leading-tight"
          >
            {title}
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            {subtitle}
          </p>
        </div>

        <div
          className={styles.carousel}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={() => slide(-1)}
            aria-label="Previous brands"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          <ul className={styles.track} ref={trackRef}>
            {brands.map((brand, i) => (
              <li className={styles.item} key={i}>
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className={styles.logo}
                    loading="lazy"
                  />
                ) : (
                  <span className={styles.name}>{brand.name}</span>
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={() => slide(1)}
            aria-label="Next brands"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
