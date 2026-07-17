# StudyFlow

An offline-first daily planner that adapts to anyone's routine — custom categories, optional tags, optional power/internet-cut tracking, and optional daily recurring anchors (prayers, workouts, standups, etc). Configured through a first-run setup wizard, not hard-coded to one person's schedule.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel

**Option A — GitHub (recommended)**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import that repo.
3. Vercel auto-detects "Vite". Leave defaults (build: `npm run build`, output: `dist`).
4. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
cd studyflow
vercel
vercel --prod
```

## What's configurable per user
- **Categories** — fully custom, with color, added/removed/renamed anytime (Settings tab)
- **Tags** — subjects, projects, or clients to track time against
- **Power/internet cuts** — off by default; toggle on and define your own ON/OFF windows
- **Daily anchors** — off by default; toggle on for recurring items like prayers, workouts, standups
- **Starting template** — Student / Working professional / Blank, chosen during onboarding

## Notes
- All data lives in the browser's `localStorage` — nothing is sent to a server.
- The service worker caches the app after first load, so it works fully offline afterward.
- Export/Import (JSON) available in Settings for backup or moving devices.
