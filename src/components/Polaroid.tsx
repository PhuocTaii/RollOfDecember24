"use client";

import { motion } from "framer-motion";
import { FilmPhoto } from "./FilmPhoto";

type Props = {
  src?: string;
  alt: string;
  caption?: string;
  meta?: string[];
  developed: boolean;
  onOpen?: () => void;
};

/** Polaroid that "prints" in, then develops from dark sepia to full colour. */
export function Polaroid({ src, alt, caption, meta, developed, onOpen }: Props) {
  return (
    <motion.figure
      initial={{ y: -28, opacity: 0, rotate: -6 }}
      animate={{ y: 0, opacity: 1, rotate: -2 }}
      transition={{ type: "spring", stiffness: 140, damping: 16 }}
      className="mx-auto w-full max-w-[300px] bg-white p-3 pb-4 shadow-[0_14px_30px_-12px_rgb(73_58_50/.5)]"
    >
      <button
        type="button"
        onClick={onOpen}
        disabled={!developed || !onOpen}
        aria-label="View photo larger"
        className="block w-full cursor-zoom-in disabled:cursor-default"
      >
        <motion.div
          className="aspect-square overflow-hidden bg-film"
          initial={false}
          animate={{
            filter: developed ? "brightness(1) sepia(0) blur(0px)" : "brightness(0.3) sepia(1) blur(5px)",
          }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <FilmPhoto key={src} src={src} alt={alt} eager className="h-full w-full object-cover" />
        </motion.div>
      </button>
      <figcaption className="mt-3 min-h-8 text-center font-hand text-2xl leading-tight" aria-live="polite">
        {developed ? (caption ?? "Worth keeping forever.") : "Developing your memories…"}
      </figcaption>
      {meta && (
        <div className="-mx-3 -mb-4 mt-3 bg-film pb-1.5">
          <div className="sprockets" aria-hidden />
          <p className="flex justify-between px-3 font-mono text-[10px] tracking-[0.25em] text-gold">
            {meta.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </p>
        </div>
      )}
    </motion.figure>
  );
}
