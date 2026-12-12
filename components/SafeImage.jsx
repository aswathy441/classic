"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

// Shows /images/name.jpg. If the photo has not been added yet, it falls back to
// the bundled placeholder /images/name.svg so the layout never breaks.
export default function SafeImage({ src, alt = "", className = "", ...rest }) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => {
        const fallback = src.replace(/\.(jpe?g|png|webp)$/i, ".svg");
        if (current !== fallback) setCurrent(fallback);
      }}
      className={`object-cover ${className}`}
      {...rest}
    />
  );
}
