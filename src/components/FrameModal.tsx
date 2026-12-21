"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { frameNumber } from "@/lib/content";
import type { Frame } from "@/lib/types";
import { FilmPhoto } from "./FilmPhoto";
import { Polaroid } from "./Polaroid";

type Step = "wish" | "developing" | "memory";
type Props = { frame: Frame; onClose: () => void };

const ctaClass =
  "mt-6 w-full rounded-full bg-tomato px-6 py-3.5 font-heading text-lg font-semibold text-paper shadow-[0_5px_0_var(--color-tomato-dark)] transition hover:brightness-105 active:translate-y-1 active:shadow-[0_1px_0_var(--color-tomato-dark)]";

/** Wish card → develop → Polaroid reveal for one frame. Escape / backdrop / × all close. */
export function FrameModal({ frame, onClose }: Props) {
  const [step, setStep] = useState<Step>("wish");
  const [zoom, setZoom] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const num = frameNumber(frame.order);
  const { memory } = frame;
  const hasMemory = !!(memory.image || memory.caption || memory.description);
  // 35mm edge markings: frame code, date (or film speed), frame number
  const meta = [`▸ ${num}A`, memory.dateLabel?.toUpperCase() ?? "ISO 400", num];

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (zoom) setZoom(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, onClose]);

  useEffect(() => {
    if (step !== "developing") return;
    const t = setTimeout(() => setStep("memory"), reduce ? 0 : 1400);
    return () => clearTimeout(t);
  }, [step, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-end justify-center bg-film/60 p-3 backdrop-blur-[2px] sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="frame-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl bg-paper px-6 pb-6 pt-7 shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close and go back to the film roll"
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream text-2xl leading-none text-cocoa transition hover:bg-gold/60"
        >
          ×
        </button>

        <AnimatePresence mode="wait" initial={false}>
          {step === "wish" ? (
            <motion.section key="wish" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
              <p className="font-mono text-xs tracking-[0.3em] text-tomato">FRAME {num}</p>
              <p className="mt-1 font-hand text-xl text-sage">A little note for you 💌</p>
              <h2 id="frame-title" className="mt-2 pr-8 font-heading text-2xl font-bold leading-tight">
                {frame.wish.title}
              </h2>
              <div className="relative mt-4 rounded-2xl border-2 border-dashed border-gold/80 bg-white/60 p-4">
                <span aria-hidden className="absolute -right-2 -top-3 rotate-12 text-xl">✨</span>
                <p className="text-[17px] leading-relaxed">{frame.wish.content}</p>
              </div>
              {hasMemory && (
                <button type="button" className={ctaClass} onClick={() => setStep("developing")}>
                  Develop this memory 📸
                </button>
              )}
              <button type="button" onClick={onClose} className="mt-4 w-full text-center text-sm text-cocoa/70 underline underline-offset-4">
                Back to the film roll
              </button>
            </motion.section>
          ) : (
            <motion.section key="memory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-2">
              <h2 id="frame-title" className="sr-only">
                {frame.label}
              </h2>
              <Polaroid
                src={memory.image}
                alt={memory.caption ?? frame.label}
                caption={memory.caption}
                meta={meta}
                developed={step === "memory"}
                onOpen={memory.image ? () => setZoom(true) : undefined}
              />
              {step === "memory" && memory.description && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 text-center leading-relaxed">
                  {memory.description}
                </motion.p>
              )}
              <button type="button" className={ctaClass} onClick={onClose}>
                Back to the film roll 🎞️
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-film/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setZoom(false);
            }}
          >
            <button
              type="button"
              autoFocus
              className="rounded-full bg-paper px-5 py-2 font-semibold text-cocoa shadow"
              onClick={() => setZoom(false)}
            >
              Close ✕
            </button>
            <FilmPhoto key={memory.image} src={memory.image} alt={memory.caption ?? frame.label} eager className="max-h-[80dvh] max-w-full rounded object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
