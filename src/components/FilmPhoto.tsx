"use client";

import { useState } from "react";
import { withBase } from "@/lib/content";

type Props = { src?: string; alt: string; className?: string; eager?: boolean };

/** Image with a clearly labelled placeholder when the file is missing or fails to load. */
export function FilmPhoto({ src, alt, className = "", eager = false }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`Photo placeholder: ${alt}`}
        className={`flex flex-col items-center justify-center gap-1 bg-[repeating-linear-gradient(135deg,#efe2c9_0_10px,#e8d8ba_10px_20px)] p-3 text-center text-cocoa/75 ${className}`}
      >
        <span aria-hidden className="text-2xl">📷</span>
        <span className="text-[11px] font-bold uppercase tracking-wider">Photo placeholder</span>
        {src && <code className="break-all text-[10px] leading-tight">public{src}</code>}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps the onError fallback simple for static files
    <img
      src={withBase(src)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
