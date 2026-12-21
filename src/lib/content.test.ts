// Run: npm test  (Node's built-in runner, via tsx)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseContent, formatBirthday, frameNumber, withBase } from "./content";

test("real birthday.json parses", () => {
  const c = parseContent(JSON.parse(readFileSync("public/data/birthday.json", "utf8")));
  assert.equal(c.recipient.name, "Phúc An");
  assert.equal(c.recipient.nickname, "Cà Chua");
  assert.ok(c.filmRoll.frames.length >= 3);
});

test("bad frames are dropped, rest sorted, defaults filled", () => {
  const c = parseContent({
    recipient: { name: "A" },
    filmRoll: {
      frames: [
        { id: "b", order: 2, wish: { content: "two" }, ornament: { type: "nope" } },
        { id: "x", wish: {} },
        "garbage",
        { id: "a", order: 1, wish: { content: "one" }, memory: {} },
      ],
    },
  });
  assert.deepEqual(c.filmRoll.frames.map((f) => f.id), ["a", "b"]);
  assert.equal(c.filmRoll.frames[1].ornament, undefined);
  assert.equal(c.recipient.nickname, "A");
  assert.equal(c.finalScene.birthdayWish, "Happy Birthday, A. 🍅");
  assert.deepEqual(c.finalScene.paragraphs, []);
  assert.equal(c.filmRoll.tomatoMessage, "You found a little tomato! 🍅");
});

test("missing recipient name throws", () => {
  assert.throws(() => parseContent({ recipient: {} }));
  assert.throws(() => parseContent(null));
});

test("date + frame helpers", () => {
  assert.equal(formatBirthday("2026-12-24"), "December 24");
  assert.equal(formatBirthday("nonsense"), undefined);
  assert.equal(frameNumber(7), "007");
});

test("withBase prefixes only root-relative paths", () => {
  process.env.NEXT_PUBLIC_BASE_PATH = "/Repo";
  assert.equal(withBase("/images/a.webp"), "/Repo/images/a.webp");
  assert.equal(withBase("https://x.com/a.png"), "https://x.com/a.png");
  assert.equal(withBase("//cdn/a.png"), "//cdn/a.png");
  delete process.env.NEXT_PUBLIC_BASE_PATH;
  assert.equal(withBase("/images/a.webp"), "/images/a.webp");
});
