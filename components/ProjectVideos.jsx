
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../app/ProjectVideos.module.css";

const REELS = [
  "https://www.instagram.com/reel/DfXDi0oPxyf/",
  "https://www.instagram.com/reel/C8b94rOvgzw/",
  "https://www.instagram.com/reel/DcOUE-7zt6P/"
];

const INSTAGRAM_PROFILE =
  "https://www.instagram.com/classic.furnishings.kerala/";

function ReelCard({ link }) {
  const embedUrl = `${link.replace(/\/$/, "")}/embed/`;
  const boxRef = useRef(null);
  const [show, setShow] = useState(false);

  // The Instagram embed is heavy (scripts + video). Load it only when the
  // card is about to be seen, instead of all three on page load.
  useEffect(() => {
    const el = boxRef.current;
    if (!el || show) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <li className={styles.card}>
      <div ref={boxRef} className={styles.reelFrame}>
        {show && (
          <iframe
            src={embedUrl}
            title="Instagram project Reel"
            loading="lazy"
            style={{
              position: "absolute",
              top: "-55px",
              left: "-54px",
              width: "360px",
              maxWidth: "none",
              height: "800px",
              border: 0,
            }}
            scrolling="no"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </li>
  );
}

export default function ProjectVideos({
  reels = REELS,
  instagramUrl = INSTAGRAM_PROFILE,
  eyebrow = "Our Projects Videos",
  title = "Videos of Projects",
  text = "Step inside the homes we've furnished. From curtains and upholstery to wallcoverings, blinds and flooring, every project is finished with care and the finest materials.",
}) {
  const trackRef = useRef(null);

  const slide = (dir) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector("li");
    const step = card ? card.offsetWidth + 16 : 268;

    track.scrollBy({
      left: dir * step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span
              className={styles.eyebrowLine}
              aria-hidden="true"
            />
            {eyebrow}
          </p>

          <h2
            id="projects-heading"
            className="max-w-sm text-3xl font-semibold leading-tight md:text-4xl md:leading-tight"
          >
            {title}
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
            {text}
          </p>

          <div className={styles.actions}>
            <a
              className={styles.button}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch More Videos
            </a>

            <div className={styles.arrows}>
              <button
                type="button"
                className={styles.arrow}
                onClick={() => slide(-1)}
                aria-label="Previous videos"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>

              <button
                type="button"
                className={styles.arrow}
                onClick={() => slide(1)}
                aria-label="Next videos"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - INSTAGRAM REELS */}
        <ul
          className={styles.track}
          ref={trackRef}
        >
          {reels.map((link) => (
            <ReelCard
              key={link}
              link={link}
            />
          ))}
        </ul>

      </div>
    </section>
  );
}
