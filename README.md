# Habit Tracker

A simple weekly habit tracker built as a test submission for Dev Weekends.

## Features

- Track a fixed list of daily habits across the current week (Sun–Sat)
- Check off habits for **today only** — past and future days are locked
- Per-habit streak counter with a 🔥 badge once you've checked in at least once
- State persists in `localStorage`, so refreshing the page keeps your progress

## Tech stack

- [Vite](https://vitejs.dev/) 8
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4 (via `@tailwindcss/vite`)

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the URL Vite prints in your terminal (usually http://localhost:5173).

## Available scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build the production bundle          |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
src/
├── App.jsx              # Habit list + weekly grid header
├── component/
│   └── Row.jsx          # Single habit row: checkboxes + streak
└── main.jsx             # React entry point
```

The habit list is currently hardcoded in [src/App.jsx](src/App.jsx#L10-L15) — edit the `habits` array to change it.

## Known limitations

- Not responsive on mobile / small screens
- Habits are hardcoded — there's no UI to add, edit, or remove them
- Streak count is a total of all checked days, not a true consecutive-day streak
