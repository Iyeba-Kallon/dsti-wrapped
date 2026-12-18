# DSTI Wrapped 2026

An animated, Wrapped-style year in review for the Directorate of Science, Technology and Innovation (DSTI), Sierra Leone. Seventeen story scenes covering the projects, launches, training, partnerships and people behind 2026.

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

Every figure, name and date lives in `content/wrapped.ts`. Change a value there and every scene that uses it updates. Totals such as people trained, the girls' percentage, launches and MoUs are calculated from the lists in that file, so edit the list entries rather than the totals. Scene order and timing are set in the `scenes` array in the same file.

## Scenes

1. Intro
2. Big year
3. Projects: 26 projects across five sectors
4. Launched: the year's big launches
5. Out and about: seven events, from the deepfake campaign launch to the She Innovate grand finale
6. PReSTrack: the national rollout
7. Health: one platform pattern, four health regulators
8. Trained: 8,664 people. 8,574 were certified at four Digital Learning Hubs (58% girls) and 90 were trained in everyday AI
9. Verify: the National AI and Deepfake Awareness Campaign
10. Leh Wi Tok: the sign-language app
11. Government services by the numbers
12. Built in-house by DSTI
13. MoUs: 9 new partnerships
14. Twelve months
15. Busiest month
16. Looking to 2027 (proposals only)
17. Summary and share card

## Controls

- Tap the right side or press the right arrow for the next scene
- Tap the left side or press the left arrow to go back
- Pause button, or the space bar, to pause and resume
- Animations are switched off and the story starts paused when the device has reduced motion turned on

## Deploy

Import the repository into Vercel. No environment variables are needed; the default Next.js settings work as is.

## Sources

Figures come from the "DSTI Projects: 2026 in Review" deck (December 2026), DSTI's official 2026 Digital Learning Hub figures, DSTI's 2026 news posts and its official social channels. Totals marked with a plus sign are minimums.
