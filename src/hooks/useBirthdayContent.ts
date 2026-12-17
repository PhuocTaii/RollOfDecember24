"use client";

import { useCallback, useEffect, useState } from "react";
import { parseContent, withBase } from "@/lib/content";
import type { BirthdayContent } from "@/lib/types";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; content: BirthdayContent };

export function useBirthdayContent() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let alive = true;
    fetch(withBase("/data/birthday.json"), { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json) => alive && setState({ status: "ready", content: parseContent(json) }))
      .catch((e: Error) => alive && setState({ status: "error", message: e.message }));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}

const KEY = "roll-dec24:discovered";

/** Discovered frame ids, kept in sessionStorage; works (in-memory) when storage is blocked. */
export function useDiscovered() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setIds(saved.filter((x) => typeof x === "string"));
    } catch {}
  }, []);

  const discover = useCallback((id: string) => {
    setIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        sessionStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return { ids, discover };
}
