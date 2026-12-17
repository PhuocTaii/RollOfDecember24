"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { GiftBox } from "@/components/Decor";
import { FilmStrip } from "@/components/FilmStrip";
import { FrameModal } from "@/components/FrameModal";
import { TomatoSticker } from "@/components/TomatoSticker";
import type { BirthdayContent, Frame } from "@/lib/types";

type Props = {
  content: BirthdayContent;
  discovered: string[];
  onDiscover: (id: string) => void;
  onFinish: () => void;
};

export function FilmGalleryScene({ content, discovered, onDiscover, onFinish }: Props) {
  const [active, setActive] = useState<Frame | null>(null);
  const [egg, setEgg] = useState(false);
  const { frames } = content.filmRoll;
  const total = frames.length;
  const seen = frames.filter((f) => discovered.includes(f.id)).length;
  const allSeen = total > 0 && seen === total;

  const open = (f: Frame) => {
    setActive(f);
    onDiscover(f.id);
  };
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!egg) return;
    const t = setTimeout(() => setEgg(false), 2600);
    return () => clearTimeout(t);
  }, [egg]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-8"
    >
      <button
        type="button"
        onClick={() => setEgg(true)}
        aria-label="A little tomato is hiding here"
        className="absolute right-3 top-3 rotate-6 rounded-full transition hover:rotate-12 active:scale-90 sm:right-8"
      >
        <TomatoSticker size={54} />
      </button>

      <header className="flex flex-col items-center text-center">
        <p className="font-hand text-2xl text-tomato">{"Let's see what's on this roll!"}</p>
        <h1 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">{content.filmRoll.title}</h1>
        <div
          role="progressbar"
          aria-label="Frames developed"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={seen}
          className="mt-5 h-2.5 w-56 overflow-hidden rounded-full bg-cocoa/10"
        >
          <motion.div
            className="h-full rounded-full bg-tomato"
            initial={false}
            animate={{ width: total ? `${(seen / total) * 100}%` : "0%" }}
          />
        </div>
        <p className="mt-2 font-mono text-xs tracking-widest text-cocoa/75">
          {seen} / {total} frames discovered
        </p>
      </header>

      <section aria-label="Film roll" className="mt-10">
        <FilmStrip frames={frames} discovered={discovered} onSelect={open} />
      </section>

      <section className="mt-16 flex flex-col items-center text-center">
        <GiftBox size={104} className={allSeen ? "motion-safe:animate-bounce" : ""} />
        <h2 className="mt-2 font-heading text-2xl font-bold">The Last Frame</h2>
        <p className="mt-1 max-w-xs text-sm text-cocoa/70">
          {allSeen
            ? "Every frame is developed. One more surprise is waiting…"
            : "Develop every frame first — or peek now if you can't wait."}
        </p>
        <button
          type="button"
          onClick={onFinish}
          className={`mt-5 rounded-full px-7 py-3 font-heading text-lg font-semibold transition active:translate-y-0.5 ${
            allSeen
              ? "bg-tomato text-paper shadow-[0_5px_0_var(--color-tomato-dark)]"
              : "bg-gold/70 text-cocoa shadow-[0_4px_0_#c9a95a]"
          }`}
        >
          Open the last frame 🎁
        </button>
      </section>

      <AnimatePresence>{active && <FrameModal key={active.id} frame={active} onClose={close} />}</AnimatePresence>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <AnimatePresence>
          {egg && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="rounded-full bg-cocoa px-5 py-3 font-semibold text-paper shadow-lg"
            >
              You found a little tomato! 🍅
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
