"use client";

import { motion } from "framer-motion";
import { frameNumber } from "@/lib/content";
import type { Frame, OrnamentType } from "@/lib/types";
import { FilmPhoto } from "./FilmPhoto";

const ORNAMENT: Record<OrnamentType, string> = {
  star: "⭐",
  tree: "🎄",
  gift: "🎁",
  camera: "📷",
  tomato: "🍅",
  candy: "🍬",
};

type Props = {
  frame: Frame;
  index: number;
  discovered: boolean;
  onSelect: (f: Frame) => void;
};

export function FilmFrame({ frame, index, discovered, onSelect }: Props) {
  const num = frameNumber(frame.order);
  const src = frame.thumbnail ?? frame.memory.image;
  const tilt = [-1.5, 1, -0.5, 1.5][index % 4];

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(frame)}
      aria-label={`Frame ${num}: ${frame.label}${discovered ? " (developed)" : ""}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ delay: 0.05 * index }}
      whileHover={{ y: -6, rotate: 0 }}
      whileTap={{ scale: 0.97 }}
      className="group relative block w-full rounded-md bg-film text-left text-cream shadow-[0_10px_24px_-12px_rgb(43_34_29/.7)]"
    >
      <div className="sprockets" aria-hidden />
      <div className="px-2.5">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[3px] bg-cocoa">
          <FilmPhoto
            key={src}
            src={src}
            alt={frame.label}
            className={`h-full w-full object-cover transition duration-500 ${discovered ? "" : "brightness-90 saturate-50 sepia-[.5]"}`}
          />
          {!discovered && (
            <span className="absolute inset-0 grid place-items-center bg-film/40 font-hand text-2xl text-cream transition group-hover:bg-film/20">
              develop me
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 py-1.5">
          <span className="font-mono text-[11px] tracking-widest text-gold">
            {num}
          </span>
          <span className="truncate text-xs font-semibold text-cream/90">
            {frame.label}
          </span>
        </div>
      </div>
      <div className="sprockets" aria-hidden />
      {frame.ornament && (
        <span
          aria-hidden
          className="absolute -right-2 -top-3 rotate-12 text-2xl drop-shadow"
        >
          {ORNAMENT[frame.ornament]}
        </span>
      )}
      {discovered && (
        <span className="absolute left-3 top-5 rounded-full bg-tomato px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-paper">
          developed
        </span>
      )}
    </motion.button>
  );
}
