"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FilmPhoto } from "@/components/FilmPhoto";
import { TomatoSticker } from "@/components/TomatoSticker";
import type { BirthdayContent } from "@/lib/types";

type Props = { content: BirthdayContent; onBack: () => void };
type Stage = "dark" | "developing" | "developed" | "letter";

const ctaClass =
  "rounded-full bg-tomato px-7 py-3.5 font-heading text-lg font-semibold text-paper shadow-[0_5px_0_var(--color-tomato-dark)] transition hover:brightness-105 active:translate-y-1 active:shadow-[0_1px_0_var(--color-tomato-dark)]";
const linkClass = "text-sm text-cream/70 underline underline-offset-4 hover:text-cream";

export function FinalScene({ content, onBack }: Props) {
  const scene = content.finalScene;
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("dark");
  const [instant, setInstant] = useState(false);
  const fast = reduce || instant;
  // Letter lines appear one after another; "fast" (reduced motion or skip) shows them all at once.
  const step = (i: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: fast ? 0 : 0.3 + i * 0.7, duration: fast ? 0 : 0.6 },
  });
  const n = scene.paragraphs.length;

  useEffect(() => {
    if (stage !== "developing") return;
    const t = setTimeout(() => setStage("developed"), reduce ? 0 : 1600);
    return () => clearTimeout(t);
  }, [stage, reduce]);

  // Hide the "Show everything" skip once the staggered letter has finished on its own.
  useEffect(() => {
    if (stage !== "letter" || fast) return;
    const t = setTimeout(() => setInstant(true), (0.9 + (n + 3) * 0.7) * 1000);
    return () => clearTimeout(t);
  }, [stage, fast, n]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex min-h-dvh flex-col items-center px-5 py-14 text-center text-cream"
    >
      {/* Darkroom: warm safelight glow + soft light leak */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(40rem 26rem at 50% 30%, rgb(217 87 69 / .22), transparent 70%), radial-gradient(22rem 18rem at 100% 0%, rgb(232 200 120 / .18), transparent 70%), #2b221d",
        }}
      />

      <AnimatePresence mode="wait">
        {stage !== "letter" ? (
          <motion.section
            key="frame"
            exit={{ opacity: 0, scale: 0.96 }}
            className="flex w-full max-w-sm flex-1 flex-col items-center justify-center"
          >
            <p className="font-mono text-[11px] tracking-[0.3em] text-gold">{scene.frameLabel}</p>

            <div className="relative mt-5 w-full rounded-md bg-film shadow-[0_20px_50px_-20px_rgb(0_0_0/.8)] ring-1 ring-cream/10">
              <div className="sprockets" aria-hidden />
              <div className="px-3">
                <motion.div
                  className="relative aspect-[4/5] overflow-hidden rounded-[3px]"
                  initial={false}
                  animate={{
                    filter:
                      stage === "dark"
                        ? "brightness(0.12) sepia(1) blur(6px)"
                        : stage === "developing"
                          ? "brightness(0.6) sepia(.6) blur(2px)"
                          : "brightness(1) sepia(0) blur(0px)",
                  }}
                  transition={{ duration: reduce ? 0 : 1.6, ease: "easeOut" }}
                >
                  {scene.image ? (
                    <FilmPhoto key={scene.image} src={scene.image} alt="The last frame" eager className="h-full w-full object-cover" />
                  ) : (
                    <div
                      className="grid h-full w-full place-items-center"
                      style={{
                        background:
                          "radial-gradient(circle at 75% 15%, #e8c878cc, transparent 55%), radial-gradient(circle at 15% 95%, #d9574599, transparent 60%), #f5e8d2",
                      }}
                    >
                      <TomatoSticker size={130} />
                    </div>
                  )}
                </motion.div>
                <p className="py-1.5 text-left font-mono text-[11px] tracking-widest text-gold">024</p>
              </div>
              <div className="sprockets" aria-hidden />
            </div>

            <div className="mt-8 flex min-h-32 flex-col items-center gap-4">
              {stage === "dark" && (
                <button type="button" className={ctaClass} onClick={() => setStage("developing")}>
                  {scene.revealCta}
                </button>
              )}
              {stage === "developing" && (
                <p className="font-hand text-2xl text-cream/80" role="status">
                  Developing…
                </p>
              )}
              {stage === "developed" && (
                <motion.button
                  type="button"
                  onClick={() => setStage("letter")}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  className="group relative flex h-28 w-56 items-end justify-center rounded-md bg-cream pb-4 font-heading text-lg font-semibold text-cocoa shadow-lg"
                >
                  {/* envelope flap */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-16 bg-[#ead9bb] [clip-path:polygon(0_0,100%_0,50%_100%)]"
                  />
                  <span aria-hidden className="absolute left-1/2 top-11 h-5 w-5 -translate-x-1/2 rounded-full bg-tomato" />
                  <span className="relative">{scene.letterCta} 💌</span>
                </motion.button>
              )}
              {stage !== "developed" && (
                <button type="button" className={linkClass} onClick={() => setStage("letter")}>
                  Skip to the note
                </button>
              )}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5 }}
            className="flex w-full max-w-xl flex-col items-center"
          >
            <article
              onClick={() => setInstant(true)}
              className="relative w-full rounded-2xl bg-cream px-6 pb-9 pt-10 text-left text-cocoa shadow-[0_24px_50px_-24px_rgb(0_0_0/.8)] sm:px-10"
            >
              <TomatoSticker size={64} className="absolute -right-3 -top-7 rotate-12" />
              <motion.h2 {...step(0)} className="font-heading text-2xl font-bold leading-tight sm:text-3xl">
                {scene.title}
              </motion.h2>
              <div className="mt-6 space-y-5 text-[17px] leading-relaxed">
                {scene.paragraphs.map((p, i) => (
                  <motion.p key={i} {...step(i + 1)}>
                    {p}
                  </motion.p>
                ))}
              </div>
              {scene.signOff && (
                <motion.p {...step(n + 1)} className="mt-7 font-bold">
                  {scene.signOff}
                </motion.p>
              )}
              {scene.birthdayWish && (
                <motion.p {...step(n + 2)} className="mt-2 font-hand text-[26px] text-tomato-dark">
                  {scene.birthdayWish}
                </motion.p>
              )}
            </article>

            <motion.div {...step(n + 3)} className="mt-14">
              <p className="font-heading text-3xl font-bold sm:text-4xl">{scene.closingHeadline}</p>
              <p className="mt-1 font-heading text-3xl font-bold text-tomato sm:text-4xl">{scene.closingEmphasis}</p>
              {scene.footer && (
                <p className="mt-6 font-mono text-[11px] tracking-[0.25em] text-cream/60">{scene.footer}</p>
              )}
            </motion.div>

            {!fast && (
              <button type="button" className={`mt-8 ${linkClass}`} onClick={() => setInstant(true)}>
                Show everything
              </button>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <button type="button" onClick={onBack} className={`mt-10 ${linkClass}`}>
        ← Back to the film roll
      </button>
    </motion.main>
  );
}
