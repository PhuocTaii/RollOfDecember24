"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { Snowfall } from "@/components/Snowfall";
import { TomatoSticker } from "@/components/TomatoSticker";
import { useBirthdayContent, useDiscovered } from "@/hooks/useBirthdayContent";
import { FilmGalleryScene } from "@/scenes/FilmGalleryScene";
import { FinalScene } from "@/scenes/FinalScene";
import { OpeningScene } from "@/scenes/OpeningScene";

type Scene = "opening" | "gallery" | "final";

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">{children}</main>
  );
}

export default function Home() {
  const state = useBirthdayContent();
  const { ids, discover } = useDiscovered();
  const [scene, setScene] = useState<Scene>("opening");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [scene]);

  if (state.status === "loading") {
    return (
      <Centered>
        <TomatoSticker size={72} className="motion-safe:animate-bounce" />
        <p className="font-hand text-2xl" role="status">
          Developing your memories…
        </p>
      </Centered>
    );
  }

  if (state.status === "error") {
    return (
      <Centered>
        <TomatoSticker size={72} />
        <h1 className="font-heading text-2xl font-bold">Oops, this roll could not be developed.</h1>
        <p className="max-w-sm text-sm text-cocoa/70">
          Check <code className="text-tomato">public/data/birthday.json</code> ({state.message}).
        </p>
        <button
          type="button"
          onClick={() => location.reload()}
          className="rounded-full bg-tomato px-6 py-3 font-semibold text-paper"
        >
          Try again
        </button>
      </Centered>
    );
  }

  const { content } = state;
  return (
    <MotionConfig reducedMotion="user">
      <Snowfall count={scene === "final" ? 0 : scene === "gallery" ? 12 : 28} />
      <AnimatePresence mode="wait">
        {scene === "opening" && (
          <OpeningScene key="opening" content={content} onStart={() => setScene("gallery")} />
        )}
        {scene === "gallery" && (
          <FilmGalleryScene
            key="gallery"
            content={content}
            discovered={ids}
            onDiscover={discover}
            onFinish={() => setScene("final")}
          />
        )}
        {scene === "final" && <FinalScene key="final" content={content} onBack={() => setScene("gallery")} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
