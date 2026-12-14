# FluentMate

Level up your English. A gamified spoken-English coach: 45 minutes a day, from basic to fluent.

## Setup

1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in the values (a free MongoDB Atlas M0 cluster works).
4. `npm run dev` and open http://localhost:3000

## What works now

- Sign up, log in, log out (JWT in httpOnly cookies, refresh in `proxy.ts`)
- API: `/api/v1/auth/*` and `/api/v1/me` (web cookies or mobile Bearer tokens)
- Dark neon game theme, app shell with sidebar and mobile bottom nav, dashboard (next lesson + XP)
- Level map (`/learn`): 12 levels on the roadmap, Level 1 fully written (7 modules × 5 lessons + boss)
- Lock system: lesson ≥ 70% opens the next lesson, boss ≥ 80% opens the next module
- Every lesson has a "New words" card (about 5 words with Bangla meaning and a play button)
- Lesson player: concept → choice / listen / build / speak questions, funny Bangla feedback, boss hearts, XP on first pass
- Daily goal (45 min), streak with a weekly freeze, 3 daily quests, 14 badges and an Awards page
- Settings: profile, timezone, daily goal, email reminders (Resend key + test email), Groq key + model + questions per practice set + test connection, voice and speed, password change
- Level exam: after all lessons of a level, a spoken AI interview (quiz fallback without Groq) scored out of 100, pass mark 70%, saved as a school-style report card
- Extra practice: a button on every lesson asks Groq (the learner's own key) for new practice questions on that lesson, as many sets as they want; half of each set is speaking; earns separate practice points (shown on the dashboard), no XP, counts as practice time
- Speaking uses the browser's free speech recognition (Chrome or Edge); listening uses browser text-to-speech

## Coming next (see the MVP plan)

Level 2 (Modules 1 to 3 and Revision 1 are written), Level 3+ content, vocabulary, Groq feedback, cron reminder emails.

Rules for code and project structure: see `CLAUDE.md`.
