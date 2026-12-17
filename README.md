# A Roll of December 24 🎞️🍅

A birthday + Christmas film-roll website for Phúc An (Cà Chua).
Next.js 15 · TypeScript · Tailwind v4 · Framer Motion. No backend.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # validates birthday.json + parser
npm run build
```

## Editing content

All text lives in **`public/data/birthday.json`** (recipient, opening copy, frames, final letter).
Add/remove items in `filmRoll.frames`; the gallery and progress count follow automatically.
Frames without `wish.content` are skipped. Leave `memory.dateLabel` out if you don't know the date.

## Adding real photos

Drop files into `public/images/frames/` with the names the JSON references:

| Frame | File to add |
|-------|-------------|
| 001 | `public/images/frames/frame-001.webp` |
| 002 | `public/images/frames/frame-002.webp` |
| 003 | `public/images/frames/frame-003.webp` |
| 004 | `public/images/frames/frame-004.webp` |

Until a file exists, the site shows a labelled "Photo placeholder" with the missing path.
Optional `thumbnail` per frame for a smaller gallery image (falls back to `memory.image`).

## Deploy

GitHub Pages: `.github/workflows/deploy.yml` builds a static export (`out/`) on every push to `main` and publishes it.
One-time setup: repo **Settings → Pages → Source → GitHub Actions**.
The site lives at `https://<user>.github.io/<repo>/`; the workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo>` so data and image paths resolve.

Preview the static build locally: `npm run build && npx serve out`.
