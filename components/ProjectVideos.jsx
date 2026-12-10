"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import styles from "../app/ProjectVideos.module.css";

// Paste ONE Instagram reel link here (remove anything after "?")
const REEL_URL = "https://www.instagram.com/p/DfXDi0oPxyf/";

// Your Instagram profile link
const INSTAGRAM_PROFILE = "https://www.instagram.com/classic.furnishings.kerala/";

export default function ProjectVideos({
  reelUrl = REEL_URL,
  instagramUrl = INSTAGRAM_PROFILE,
  eyebrow = "Our Projects Videos",
  title = "Videos of Projects",
  text = "Step inside the homes we've furnished. From curtains and upholstery to wallcoverings, blinds and flooring, every project is finished with care and the finest materials.",
}) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Start the animation when the section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Re-process the embed if the Instagram script was already loaded
  useEffect(() => {
    if (window.instgrm) window.instgrm.Embeds.process();
  }, [reelUrl]);

  const words = title.split(" ");

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {eyebrow}
          </p>

          <h2
            id="projects-heading"
            className={`${styles.title} max-w-sm text-3xl font-semibold leading-tight md:text-4xl md:leading-tight`}
            aria-label={title}
          >
            {words.map((word, i) => (
              <span key={i} aria-hidden="true">
                <span className={styles.wordMask}>
                  <span className={styles.word} style={{ "--i": i }}>
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>

          <p className={`${styles.text} mt-4 max-w-md text-sm leading-relaxed text-ink/70`}>
            {text}
          </p>

          <a
            className={styles.button}
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Watch More Videos</span>
          </a>
        </div>

        <div className={styles.media}>
          <span className={styles.outline} aria-hidden="true" />

          {/* Rotating badge */}
          <div className={styles.badge} aria-hidden="true">
            <svg viewBox="0 0 120 120" className={styles.badgeText}>
              <defs>
                <path
                  id="badgeCircle"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#badgeCircle">
                  Watch our work • Classic Furnishings •
                </textPath>
              </text>
            </svg>
            <span className={styles.badgePlay}>▶</span>
          </div>

          <div className={styles.frame}>
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={reelUrl}
              data-instgrm-version="14"
              style={{ margin: 0, width: "100%", minWidth: 0, maxWidth: "100%" }}
            >
              <a href={reelUrl} target="_blank" rel="noopener noreferrer">
                Watch this project on Instagram
              </a>
            </blockquote>
          </div>
        </div>
      </div>

      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onLoad={() => window.instgrm && window.instgrm.Embeds.process()}
      />
    </section>
  );
}
