# Waah Auto

Nepal bike research site with downloadable creator infographics (price history, journey timelines, A vs B compares).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Curated JSON bike data (`src/data/bikes`)
- Recharts + `html-to-image` for PNG exports

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run start` — serve production build

## Data

Edit or add JSON files under `src/data/bikes/`, then register them in `src/data/bikes/index.ts`.

Seed prices are marked `"sampleData": true` until you verify against dealer / primary sources.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: Next.js (defaults are fine).
4. Deploy. Optional: add custom domain `waahauto.com` later.

Infographic credit currently shows `waahauto.com` as a placeholder brand URL.

## License note for downloads

Free to use in content with the visible Waah Auto credit left on the graphic.
