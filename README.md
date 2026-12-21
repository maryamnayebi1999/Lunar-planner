# LUNAR — Purple Moon 🌙
React + TypeScript + Vite. Local-first (localStorage), PWA, GitHub Pages ready.

## Run
npm install && npm run dev
## Build / deploy
npm run build; push to `main` — the workflow in .github/workflows/deploy.yml publishes `dist` (enable Pages → "GitHub Actions").
Put your room image at `public/room.webp` (a gradient is the fallback).

## Not implemented yet
Sticker Studio (drag/resize/rotate/upload), Persian-calendar recurring tasks, notifications, per-object hotspots inside zoomed scenes, i18n toggle, automated tests. Scheduled notifications while closed need a push backend.
