# Weekly Meal & Routine Timetable

Single-page printable 7-day x 6-slot meal and routine planner for **Baby**, **Toddler**, **Teenager**, and **Home** templates.

- **Run unit tests:** `npm test`
- **Deploy:** Push to `main` to trigger `.github/workflows/deploy.yml` (runs Vitest and publishes `www/` to GitHub Pages).
- **Save note:** The starter sign-in gate persists locally in `sessionStorage`/`localStorage`; swap `persistPlan` for Firebase Auth + Firestore (and `securePost` for encrypted API calls) before production launch.
