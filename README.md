# DSTI Wrapped 2026

An animated, Wrapped-style year in review for the Directorate of Science, Technology and Innovation (DSTI), Sierra Leone. Ten story scenes covering the projects, launches, training, partnerships and people behind 2026.

Built by Team Magic. For Sierra Leone.

## Stack

- Next.js (App Router) and TypeScript
- Tailwind CSS
- CSS keyframe animations, no animation library
- No backend or database

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

Every figure, name and date lives in `content/wrapped.ts`. Change a value there and every scene that uses it updates. Scene order and timing are set in the `scenes` array in the same file.

## Controls

- Tap the right side or press the right arrow for the next scene
- Tap the left side or press the left arrow to go back
- Pause button, or the space bar, to pause and resume
- Animations are switched off and the story starts paused when the device has reduced motion turned on

## Deploy

Import the repository into Vercel. No environment variables are needed; the default Next.js settings work as is.

## Sources

Figures come from DSTI's 2026 news posts and official social channels. Totals marked with a plus sign are minimums.
