@AGENTS.md

# FluentMate: project rules

## Language

Always reply in English in the terminal, even when the user writes in Bangla or Banglish.

FluentMate is a personal, gamified spoken-English app. It takes one learner from basic English to fluent speaking through a locked path: Level → Module → Lesson. The learner's job is 45 minutes of practice a day; the app provides all course content.
Web MVP now; a React Native (Expo) app may later use the same `/api/v1` API.

## Stack

Next.js 16 (App Router, `cacheComponents` on) · TypeScript · Tailwind CSS 4 · shadcn/ui style components on `radix-ui` · MongoDB + Mongoose 9 · JWT with `jose` · `bcryptjs` · Zod 4 · Resend (REST API) · Recharts · Vercel Cron · Groq API (OpenAI-compatible) · Web Speech API (browser text-to-speech and speech recognition).
Deployed on the Vercel Hobby (free) plan. Do not add paid services.

## Commands

- `npm run dev`: dev server
- `npm run build`: production build; also type-checks
- `npm run lint`: ESLint
- `npx tsc --noEmit`: type-check only

Before saying a change is done, run `npx tsc --noEmit`, `npm run lint` and `npm run build`. All three must pass with no errors or warnings.

## Code style

- Write for a junior developer: simple, readable code. No clever one-liners and no complex abstractions.
- Small components. One component per file. Split a file when it passes about 100 lines. Never build one huge component.
- File names `kebab-case.tsx`, components `PascalCase`, functions and variables `camelCase`.
- Clear names instead of comments. Comment only to explain *why* (a non-obvious rule or limit), never to repeat what the code says.
- Props get a `type XxxProps = {...}` right above the component.
- Server Components by default. Add `"use client"` only when a component needs state, effects or event handlers.
- Logic that isn't UI goes into plain functions: `features/<name>/lib/` (pure, no database) or `src/server/services/` (database).
- Don't name a variable `module` (reserved in Node). Use `courseModule`.
- Use the `@/` import alias.

## Folder structure

```
src/
  app/                 Routes only. Pages are short and compose feature components.
    (auth)/            Login, signup, forgot and reset password
    (app)/             Pages inside the app shell
    api/v1/            REST API for the web app and the future mobile app
    api/cron/          Vercel Cron jobs
    logout/            Clears session cookies
  components/
    ui/                Base components (button, card, dialog...). No business logic.
    layout/            App shell: sidebar, header, mobile nav
    shared/            Reusable pieces used by many features
  content/             Course content and core vocabulary (typed data, written by hand; read directly, not stored in MongoDB)
  features/<name>/     Frontend code of one feature
  server/              Backend code (server only)
    config/  db/  models/  services/  mappers/  auth/  http/  email/  ai/
  config/              App name, navigation
  lib/                 Small shared helpers (cn, dates, api client, confetti, speech)
  proxy.ts             Login redirects and access token refresh for pages
```

Every feature folder uses the same files. Only add the ones it needs:

```
features/<name>/
  components/    UI; group by screen when there are many (level-map/, lesson-player/)
  hooks/         Client state hooks
  lib/           Pure functions (no React, no database)
  api.ts         Browser calls to /api/v1 (used by client components)
  queries.ts     Server-side reads for Server Components (starts with import "server-only")
  schemas.ts     Zod schemas, shared by forms and API routes
  types.ts       TypeScript types (the shapes the UI uses)
```

## How data flows

- **Reading:** `page.tsx` → `features/x/queries.ts` → `server/services/x.service.ts` → MongoDB.
- **Changing:** client component → `features/x/api.ts` → `app/api/v1/.../route.ts` → `server/services/x.service.ts` → MongoDB.
- Pages never talk to Mongoose models directly. API routes stay thin: parse input with Zod, call one service, return JSON.
- Services return database documents. Mappers in `server/mappers/` turn them into the types in `features/*/types.ts`.

## Adding a new feature

1. `src/features/<name>/` with `types.ts`, `schemas.ts`, `queries.ts`, `api.ts`, `components/`.
2. Model in `src/server/models/<name>.model.ts`, logic in `src/server/services/<name>.service.ts`.
3. API routes in `src/app/api/v1/<name>/route.ts`.
4. Page in `src/app/(app)/<name>/page.tsx`. Add a menu item in `src/config/navigation.ts` if needed; the sidebar and mobile nav read it.

Don't reorganise the existing structure to add a feature.

## Backend rules

- Every file in `src/server/` starts with `import "server-only"`. Exceptions: `auth/tokens.ts` and `auth/cookies.ts`, which `proxy.ts` also uses.
- Never import from `src/server/` in a client component.
- Mongoose models: write an explicit `interface XxxFields`, then `new Schema<XxxFields>(...)`, then
  `export const Xxx = (models.Xxx as Model<XxxFields>) || model<XxxFields>("Xxx", schema)`.
- Every user document has `userId`. Every query filters by the current user. Load single documents with `findOwned()` from `server/services/ownership.ts`; it returns "not found" for other users' data. Course content (levels, modules, lessons, core vocabulary) is shared and has no `userId`.
- Throw `AppError` helpers (`badRequest`, `unauthorized`, `notFound`, `conflict`) from `server/http/app-error.ts`. The route wrappers turn them into `{ "error": "message" }` with the right status.
- Wrap route handlers with `authRoute` (logged-in user in `context.user`), `publicRoute` or `cronRoute` from `server/http/api-handler.ts`. Validate input with the feature's Zod schema.
- Route params come from `RouteContext<"/api/v1/...">` and are awaited: `const { lessonId } = await params;`.
- In `catch` blocks that can run inside Next.js rendering, call `unstable_rethrow(error)` first.
- Use `connectDB()` from `server/db/connect.ts`. Never open a second connection.
- Dates for days are `"YYYY-MM-DD"` strings in the user's timezone (`getUserToday(user)`, `getDateKeyInTimeZone`). Moments in time are `Date`.
- Error messages are written for the user: say what went wrong and what to do.

## Auth

- Access token 15 minutes, refresh token 30 days, signed with `jose` (HS256).
- Web: httpOnly cookies `fm_access` and `fm_refresh`. `proxy.ts` refreshes an expired access token for pages; `lib/api-client.ts` does it for API calls.
- Mobile: send `X-Client: mobile` to login, signup and refresh to get tokens in the body, then `Authorization: Bearer <token>`.
- `tokenVersion` on the user invalidates all tokens (log out everywhere, password change, password reset).
- Server Components get the user with `requireSessionUser()` (`server/auth/session.ts`), which is wrapped in React `cache`.

## Course and unlock rules (keep these in sync with the code)

- Path: Level → Module → Lesson. Phase 1 (Levels 1–6) targets A2, Phase 2 (Levels 7–9) B1, Phase 3 (Levels 10–12) B2 fluency.
- Content lives in `src/content/` (`course.ts` lists the levels; one file per module in `levels/level-N/`). The app reads it directly; only user progress is saved in MongoDB (`LessonProgress`).
- A lesson has a concept (story, pattern, examples) and questions of four types: `choice`, `listen`, `build` (Bangla to English), `speak`. A boss has no concept. Use the helpers in `content/helpers.ts`.
- Every lesson has 10 questions (the last one is `speak`), every boss 8 to 10. A revision module comes after every 3 modules (`revision-N.ts`, slugs `lN-rM-...`): short recap concept, review questions, and a boss. It unlocks like any other module.
- A lesson can list about 5 new words with their Bangla meaning in `vocabulary` (helper `vocab(word, bn)`). They are shown as a "New words" card on the concept screen, each with a play button. Revision lessons and bosses have none.
- Slugs are permanent (`l1-m2-l3-...`): progress is stored by slug, so never rename one after release.
- Grading is pure and shared by the client and the server: `features/lesson/lib/grade.ts`. The server re-grades on submit; never trust a score from the browser. A speak answer passes at 60% word match (`speak-score.ts`).
- Everything starts locked except the first lesson. A lesson unlocks when the previous one is passed (score ≥ 70%). A module's boss quiz unlocks when all its lessons are passed; passing the boss (≥ 80%) unlocks the next module. The level exam unlocks the next level: the first lesson of a level also needs the exam of the level before it (`features/course/lib/unlock.ts`). The exam is saved in `LessonProgress` under the slug `exam-level-N` (`getExamSlug`) so unlock logic can see it.
- Unlock logic is pure and lives in `features/course/lib/unlock.ts`.
- `completeLesson` in `server/services/progress.service.ts` is the one place that updates lesson result, unlocks, daily activity, streak, XP, skills and badges.

## Gamification rules (keep these in sync with the code)

- XP: lesson 10, module boss 50, level exam 200, daily quest 20 (`features/habits/lib/xp.ts`). 150 XP per player level. XP comes only from real learning activity, never from opening the app. Lesson and boss XP is given only the first time a lesson is passed.
- Practice time: the lesson player measures time from opening a lesson to submitting it. The server caps one lesson at 20 minutes (`MAX_SECONDS_PER_LESSON` in `features/habits/lib/activity.ts`). Time and per-day counters are saved in `DailyActivity` (one document per user per day).
- Daily goal: default 45 minutes (`user.dailyGoalMinutes`). A day counts for the streak when today's practice time reaches the goal.
- Streak: one missed day is covered by a streak freeze; one freeze per week (weeks start on Monday). The freeze is refilled when the first streak check of a new week runs, no cron needed. The visible streak drops to 0 only when it can no longer be continued today.
- Streak logic is pure and lives in `features/habits/lib/streak.ts`.
- Daily quests: 3 per day picked from a pool in `features/habits/lib/quests.ts`. The same date always gives the same quests, and the 3 quests measure different things. A quest completes on its own when its counter reaches the target, and gives XP once.
- Boss quizzes use hearts: 5 per attempt, one lost per wrong answer. At 0 hearts the attempt ends.
- Level exam (`/exam/[levelNumber]`, opens when every lesson and boss of the level is passed; pass mark 70%, `EXAM_PASS_SCORE`; 200 XP on the first pass): a spoken conversation of 8 answers with a Groq examiner (`server/ai/exam-conversation.ts`). Topics come from random modules of the level; in turns 3 and 6 the learner asks the questions. The browser turns speech into text and reads the examiner aloud. After the last answer, Groq scores grammar, vocabulary, fluency and topic coverage, and the app calculates the final score itself (`features/exam/lib/exam-score.ts`; very short talk is capped at 50). Without a Groq key, or when Groq fails at the start, the learner gets a quiz of 12 random questions from the level instead (no hearts, graded by the server). Every finished try is saved in `LevelExam` and shown as a report card on `/report-cards`. A level counts as completed only after its exam is passed.
- Skills tracked: speaking, listening, vocabulary, grammar, fluency.
- Badges are defined in `features/awards/lib/badge-definitions.ts` (id, name, Bangla description, icon, rule) and checked after every completed lesson. Earned badges are saved in `UserBadge`; never remove or rename a badge id after release.
- No leaderboard and no multiplayer: this is a single-learner app.

## Vocabulary

- Core vocabulary (about 500 high-frequency words + 100 office and tech words) will live in `src/content/vocabulary/`, each with a Bangla meaning, an example and an SVG icon name. Images come later.
- Review uses spaced repetition (1, 3, 7, 14 days) in `features/vocabulary/lib/review-schedule.ts`.
- After the core list, Groq suggests new topic words. Generated words are saved once in MongoDB and never generated again.

## AI (Groq)

- All Groq calls go through `server/ai/groq-client.ts`, server side only. Never call Groq from the browser.
- The rule engine decides what to practise (plan, reviews, difficulty, unlocks). Groq is used only for speaking feedback, Bangla-to-English checks, roleplay, extra practice sentences, new vocabulary and funny Bangla email text.
- Prompts ask for short JSON answers, validated with Zod. Cache results in MongoDB when the same request can repeat.
- Every user uses their own Groq key, so the app sets no daily AI limit. When Groq fails or is not set up, the app keeps working with rule-based content.
- Extra practice: every lesson has a "Generate extra practice" button (concept screen and result screen). It asks Groq for a set of new questions on that lesson (`server/services/practice.service.ts`, prompt in `features/practice/lib/build-prompt.ts`), checks every question with Zod and keeps only the valid ones. Sets are saved in `PracticeSet` and played at `/practice/[setId]`. The user can generate as many sets as they want. The number of questions per set is `practiceBatchSize` in Settings (3 to 10, default 5). Half of every set (rounded up) is speaking. Extra practice gives no XP, no quest progress and no unlocks. It adds practice time toward the daily goal and practice points (1 per correct answer, 2 per correct speak answer; `features/practice/lib/points.ts`), both only the first time a set is finished. Practice points are saved on `User.practicePoints`, shown in their own dashboard card, and never change the player level.

## Settings

- Everything the user can set up lives on the Settings page (`/settings`), one form per section: profile, timezone and daily goal; email reminders (on/off, Resend key, sender); Groq (API key, model, questions per practice set, test connection); speech (voice, speed); account (change password).
- Profile fields live on `User`. Everything else lives in `UserSettings` (one document per user, created on first read by `getUserSettings()`).
- API keys entered in Settings are encrypted with AES-256-GCM before saving (`server/config/crypto.ts`) and never sent back to the browser. The browser only sees whether a key is saved and its last 4 characters. An empty key field keeps the saved key; "Remove saved key" deletes it.
- Read a saved key only on the server with `readSavedKey()` in `settings.service.ts`.
- "Test connection" lists the models the Groq key can use (`GET /models`), so model names are never hard-coded in the UI. The default model is `DEFAULT_GROQ_MODEL` in `user-settings.model.ts`.
- Resend is called with plain `fetch` (`server/email/send-email.ts`), no SDK. `onboarding@resend.dev` only sends to the Resend account's own email address.
- Speech settings reach the lesson player through `SpeechSettingsProvider`; `ListenButtons` reads them with `useSpeechSettings()`.
- Changing the password bumps `tokenVersion` (other devices are logged out) and gives the current device fresh tokens.

## Reminders and cron

- `/api/cron/daily` at 15:00 UTC: reminder when today's goal is not done, and streak-at-risk alerts. `/api/cron/weekly` Friday 03:00 UTC: weekly report. Defined in `vercel.json`.
- Hobby plan crons run once a day, somewhere inside the scheduled hour. That is why there is no per-user reminder time: reminders go out once a day around 9 PM Bangladesh time.
- Notifications use a unique `dedupeKey` so a reminder is never created twice. A user gets at most one reminder email per day.
- Email text is a short, funny Bangla motivational message generated by Groq, with a fixed fallback message when Groq is not available.
- Without a Resend key, emails are printed to the console.

## UI and design

- Look: a dark neon game. Deep navy and purple background, neon blue `primary`, neon purple `accent`, neon green `success`. Animated XP bar, unlock and badge celebrations, a level map that shows locked and unlocked stages.
- Fonts: a bold display font for headings (`font-display`), Geist for text, Noto Sans Bengali for Bangla text.
- Use design tokens (`bg-card`, `text-muted-foreground`, `bg-success`...), never raw hex colors in components. Tokens live in `src/app/globals.css`.
- Language: menus, buttons, form labels and settings are English, sentence case, plain verbs. Buttons say what they do ("Start lesson"); the toast repeats it ("Lesson started"). Everything else (lesson explanations, feedback, quests, badges, empty states, emails) is funny, friendly Bangla.
- Empty states tell the user what to do next. Show loading text on buttons while saving ("Saving").
- Must work on mobile (bottom nav) and with keyboard focus. Motion respects reduced motion (`lib/celebrate.ts`).
- With `cacheComponents`, anything that reads cookies, params, search params or `usePathname` must be inside a `<Suspense>` boundary.

## Environment variables

See `.env.example`: `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `APP_URL`, `CRON_SECRET`. Groq and Resend keys are set per user in Settings. They are read through `getEnv()` in `server/config/env.ts`. Never commit `.env.local`.

## Don'ts

- Don't add mock data to the app; read real data through `queries.ts`. Course content in `src/content/` is real data, not mock data.
- Don't put business logic in components or route files.
- Don't add a new library when a few lines of plain code will do.
- Don't change the XP, streak, unlock or badge rules without updating this file and the README.

## Mobile app

The React Native (Expo) app lives in `../fluentmate-mobile-app` and uses the same `/api/v1` API with `X-Client: mobile` and Bearer tokens. Everything a page reads also has a GET endpoint for the app: `/me`, `/course`, `/habits`, `/badges`, `/lessons/[lessonSlug]`, `/practice/[setId]`, `/levels/[levelNumber]/exam`, `/report-cards`, `/settings`.

- When you change an API response shape, update the mobile app types in `../fluentmate-mobile-app/src/features/*/types.ts`.
- When you change XP, streak, unlock, heart or badge rules, update this file, the README and the pure helpers copied to the mobile app (see its README).
