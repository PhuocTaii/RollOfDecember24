"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { FairyLights, FilmCamera, GiftBox, TreeSticker } from "@/components/Decor";
import { TomatoSticker } from "@/components/TomatoSticker";
import { formatBirthday } from "@/lib/content";
import type { BirthdayContent } from "@/lib/types";

type Props = { content: BirthdayContent; onStart: () => void };

export function OpeningScene({ content, onStart }: Props) {
  const reduce = useReducedMotion();
  const [flash, setFlash] = useState(false);
  const { opening } = content.site;
  const date = formatBirthday(content.recipient.birthday);

  const start = () => {
    if (flash) return;
    setFlash(true);
    setTimeout(onStart, reduce ? 0 : 700);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      className="relative z-10 flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
    >
      <FairyLights />
      <TreeSticker size={84} className="absolute bottom-6 left-3 -rotate-6 opacity-90 sm:left-10" />
      <GiftBox size={64} className="absolute bottom-8 right-5 rotate-6 sm:right-12" />

      <p className="font-hand text-2xl text-tomato">{opening.eyebrow}</p>

      <motion.div
        className="relative my-7 w-56 sm:w-64"
        animate={flash ? { scale: [1, 0.92, 1.06, 1], rotate: [0, -4, 3, 0] } : { y: [0, -6, 0] }}
        transition={flash ? { duration: 0.6 } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <FilmCamera className="w-full drop-shadow-[0_14px_14px_rgb(73_58_50/.25)]" />
        <TomatoSticker size={78} className="absolute -right-8 -top-10 rotate-12" />
      </motion.div>

      <h1 className="max-w-xl font-heading text-4xl font-bold leading-tight sm:text-5xl">{opening.heading}</h1>
      <p className="mt-3 text-lg">
        {date && <>{date} — </>}
        <span className="font-bold text-tomato">{content.recipient.name}</span>
        {"'s Birthday"}
      </p>

      <button
        type="button"
        onClick={start}
        className="mt-9 rounded-full bg-tomato px-8 py-4 font-heading text-lg font-semibold text-paper shadow-[0_6px_0_var(--color-tomato-dark)] transition hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_var(--color-tomato-dark)]"
      >
        {opening.cta}
      </button>
      <p className="mt-6 max-w-xs text-sm text-cocoa/60">{content.site.tagline}</p>

      <AnimatePresence>
        {flash && !reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-50 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.95, 0] }}
            transition={{ duration: 0.65, times: [0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>
    </motion.main>
  );
}
