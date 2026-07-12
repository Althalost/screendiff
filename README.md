# ScreenDiff Compare

Visually compare the real-world size of monitors, laptops, and phones — enter a diagonal and an aspect ratio, and see the screens drawn to scale, side by side or overlapped.

**Live demo:** [screendiff-amber.vercel.app](https://screendiff-amber.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white)

![ScreenDiff Preview](https://althalost.github.io/portfolio/projects/ScreenDiffCompare.png)

## Why

A diagonal measurement alone doesn't tell you much — a 24" and a 27" monitor sound close, but "how much bigger, really?" is hard to picture from a spec sheet. Aspect ratio changes the math too: a 21:9 ultrawide and a 16:9 monitor with the same diagonal have very different real dimensions. ScreenDiff Compare does the geometry for you and draws it to scale.

## Features

- Compare up to 3 screens at once, with independent diagonal, aspect ratio, and corner style per device
- Side-by-side or overlapped view, with center/corner alignment for the overlap mode
- Portrait/landscape rotation
- Grouped aspect ratio presets (monitors, laptops, phones) with real device references, or fully custom ratios
- Comparison stats: width/height/area in inches, with % difference vs. the largest screen
- Reorderable device cards, add/remove any of the 3 slots independently

## How the math works

Given a diagonal `d` and an aspect ratio `w:h`, the screen is treated as a right triangle where the diagonal is the hypotenuse:

```
k = d / √(w² + h²)
width  = w × k
height = h × k
```

This lives in [`src/lib/geometry.ts`](./src/lib/geometry.ts) as a pure function, covered by unit tests in [`src/lib/geometry.test.ts`](./src/lib/geometry.test.ts).

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Vitest** for unit tests
- No backend — all state lives in the browser, nothing is persisted or sent to a server

## Project structure

```
src/
├── app/                  # Routes: home, about, privacy-policy, terms
├── components/           # DeviceBox, CanvasControls, ComparisonStats, layout/
├── hooks/                # useDeviceGeometry, useElementSize
└── lib/                  # geometry.ts, types.ts, deviceStyles.ts
```

## Running locally

```bash
git clone https://github.com/Althalost/screendiff.git
cd screendiff
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing

```bash
npm test
```

## Roadmap

- [ ] Unit toggle (inches ↔ cm)
- [ ] Share/export a comparison as an image or URL
- [ ] Ad monetization once the site has real traffic

## Connect

Built by Pablo — [LinkedIn](https://linkedin.com/in/pablo-elias-lópez-marcano-114345208) · [GitHub](https://github.com/Althalost)
