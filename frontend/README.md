# GameSense AI frontend

React 19 + Vite application for the GameSense AI gaming discovery experience.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Main routes

- `/` — Home
- `/explore` — Explore Games
- `/recommendations` — Recommendations
- `/similar` — Similar Games
- `/analyzer` — Review Analyzer (demonstration mode)
- `/insights` — Gaming Insights
- `/hub` — Judge Hub
- `/about` — About

The Review Analyzer currently uses `src/utils/sentimentDemo.js`. It is not connected to the FastAPI backend yet.

## About this source code

The original `src` folder was lost. This version was reconstructed from the production build, so component and file names are new and many local variable names are still short. All eight pages were compared with the production build.
