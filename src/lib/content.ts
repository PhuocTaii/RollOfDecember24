import { ORNAMENTS, type BirthdayContent, type Frame, type OrnamentType } from "./types";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const obj = (v: unknown): Obj => (isObj(v) ? v : {});
const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(str).filter((s): s is string => !!s) : [];

function parseFrame(raw: unknown, index: number): Frame | null {
  if (!isObj(raw)) return null;
  const wish = obj(raw.wish);
  const memory = obj(raw.memory);
  const content = str(wish.content);
  // A frame without a wish has nothing to show; skip it instead of crashing.
  if (!content) return null;
  const ornament = str(obj(raw.ornament).type) as OrnamentType | undefined;
  return {
    id: str(raw.id) ?? `frame-${index + 1}`,
    order: typeof raw.order === "number" ? raw.order : index + 1,
    label: str(raw.label) ?? `Frame ${index + 1}`,
    thumbnail: str(raw.thumbnail),
    wish: { title: str(wish.title) ?? "A little wish for you", content },
    memory: {
      image: str(memory.image),
      caption: str(memory.caption),
      description: str(memory.description),
      dateLabel: str(memory.dateLabel),
    },
    ornament: ornament && ORNAMENTS.includes(ornament) ? ornament : undefined,
  };
}

/** Validates birthday.json at runtime; throws only when the recipient name is missing. */
export function parseContent(raw: unknown): BirthdayContent {
  if (!isObj(raw)) throw new Error("birthday.json is not an object");
  const recipient = obj(raw.recipient);
  const name = str(recipient.name);
  if (!name) throw new Error("birthday.json: recipient.name is required");
  const nickname = str(recipient.nickname) ?? name;

  const site = obj(raw.site);
  const opening = obj(site.opening);
  const roll = obj(raw.filmRoll);
  const fin = obj(raw.finalScene);

  const frames = (Array.isArray(roll.frames) ? roll.frames : [])
    .map(parseFrame)
    .filter((f): f is Frame => f !== null)
    .sort((a, b) => a.order - b.order);

  return {
    recipient: { name, nickname, birthday: str(recipient.birthday) },
    site: {
      title: str(site.title) ?? "A Roll of December 24",
      tagline: str(site.tagline) ?? "A little roll of memories, made for you.",
      opening: {
        eyebrow: str(opening.eyebrow) ?? "A little something for you",
        heading: str(opening.heading) ?? "Someone has a special day today…",
        cta: str(opening.cta) ?? "Develop your surprise 📸",
      },
    },
    filmRoll: {
      title: str(roll.title) ?? "A little roll for you",
      frames,
      tomatoHint: str(roll.tomatoHint) ?? "psst… tap me",
      tomatoMessage: str(roll.tomatoMessage) ?? "You found a little tomato! 🍅",
    },
    finalScene: {
      frameLabel: str(fin.frameLabel) ?? "THE END OF THIS ROLL",
      revealCta: str(fin.revealCta) ?? "Develop the last frame 📸",
      letterCta: str(fin.letterCta) ?? "Read one last note",
      image: str(fin.image),
      title: str(fin.title) ?? "And now, the next frame is yours.",
      paragraphs: strList(fin.paragraphs),
      signOff: str(fin.signOff),
      birthdayWish: str(fin.birthdayWish) ?? `Happy Birthday, ${nickname}. 🍅`,
      closingHeadline: str(fin.closingHeadline) ?? "The roll ends here.",
      closingEmphasis: str(fin.closingEmphasis) ?? "Your story goes on. ✨",
      footer: str(fin.footer),
    },
  };
}

/** "2026-12-24" -> "December 24"; undefined if missing/invalid (never invent a date). */
export function formatBirthday(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
}

export const frameNumber = (order: number) => String(order).padStart(3, "0");

/** Prefix root-relative paths ("/images/a.webp") with the deploy base path (GitHub Pages subfolder). */
export const withBase = (path: string) =>
  path.startsWith("/") && !path.startsWith("//") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : path;
