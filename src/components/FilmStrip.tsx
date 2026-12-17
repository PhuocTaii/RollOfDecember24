import type { Frame } from "@/lib/types";
import { FilmFrame } from "./FilmFrame";

type Props = { frames: Frame[]; discovered: string[]; onSelect: (f: Frame) => void };

export function FilmStrip({ frames, discovered, onSelect }: Props) {
  if (frames.length === 0) {
    return (
      <p className="mx-auto max-w-sm rounded-2xl bg-paper p-6 text-center shadow">
        This roll is still empty. Add frames in <code className="text-tomato">public/data/birthday.json</code>.
      </p>
    );
  }
  return (
    <ul className="mx-auto grid max-w-md grid-cols-1 gap-x-6 gap-y-8 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4">
      {frames.map((f, i) => (
        <li key={f.id}>
          <FilmFrame frame={f} index={i} discovered={discovered.includes(f.id)} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}
