# Changelog

Every release of FocusFlow, newest first. Each version is a git tag.

## 1.0.1 (2026-12-10)

Search and sharing, and the build fixed.

- **Fixed** the build: an unused SVG loader rule in `next.config.js` asked
  for `@svgr/webpack`, which isn't installed, so the app icon broke every
  build since it was added. The rule is gone and the icon is linked.
- **Added** search and share metadata: a canonical URL per public page, Open
  Graph and Twitter cards with a 1200x630 share image drawn from the app
  icon, `WebApplication` JSON-LD, `robots.txt` and `sitemap.xml`.
- **Changed** the signed-in pages (dashboard, study session, timer) to
  `noindex`; `robots.txt` keeps crawlers out of them and the API.
- **Changed** the landing page to render on the server, so its heading and
  copy are in the HTML; only the theme toggle and the sign-in button wait
  for the browser.
- **Fixed** the version on the landing and sign-in pages, which still read
  0.11.1.
- **Added** a small "by Abhinav Gupta" credit, linking to
  [abgupta.me](https://abgupta.me), under the landing page, the sign-in card
  and the dashboard.
- **Security:** Next.js 15.5.9 to 15.5.29, the first 15.x release clear of
  the framework's advisories (`npm audit`).
- **Security:** Better Auth 1.4.10 to 1.7.7, the first release clear of its
  two critical advisories (OAuth state usable as a magic link; OAuth
  refresh-token replay), and jsPDF 4.0.0 to 4.2.1 (HTML injection in its
  new-window output), plus `npm audit fix` for the rest of the dependency
  tree. `npm audit` is down from 17 findings to 4: next's bundled PostCSS
  (fixed only in Next 16) and `@tailwindcss/typography`'s PostCSS selector
  parser (fixed only in a major bump).
- **Database:** Better Auth 1.7 checks the schema at start-up and refuses
  every auth request on a mismatch, and expects an `accounts.password`
  column even with email sign-in off. The column is added to
  `prisma/schema.prisma` (nullable, never written for Google accounts);
  run `npm run db:push` against the production database before this
  release deploys.
- Moved to [focusflow.abgupta.me](https://focusflow.abgupta.me); the old
  `focusflow-abg.vercel.app` address redirects there.
- Rewrote the README and moved the release notes here.
- Added an app icon (a stopwatch ring around a check) in place of the
  browser's default.

## 1.0.0 (2026-01-09)

The public launch.

- Status set to live and stable.
- Responsiveness and performance passes across the app.
- README rewritten with the full feature list.

## 0.11.1 (2026-01-09)

- **Fixed** the middleware crashing on Vercel's edge runtime: it now checks
  for the session cookie instead of running the full database auth check,
  which also removes the dynamic-code-evaluation build error.

## 0.11.0 (2026-01-09)

Ambient sound and a responsive layout.

- **Added** ambient sound while you study: Rain, Ocean Waves, Forest,
  Fireplace and White Noise, streamed from Supabase Storage (no audio in the
  repo), with volume, mute, loading states, and playback that continues
  across pages.
- **Changed** every page to a fully responsive layout, from phones to wide
  desktops, with no horizontal overflow.
- **Changed** the full-screen timer page: the timer takes the whole screen
  when the sidebars are off, and sits beside them otherwise.
- **Improved** the floating timer: it stays inside the viewport, snaps to
  corners, moves back on screen after a resize, and hides on the timer page.
- **Fixed** task cards overflowing (tags now wrap) and dropdowns opening in
  the wrong place.

## 0.10.0 (2026-01-09)

Exports, settings and a new timer page.

- **Added** session export as CSV or a landscape PDF report (with totals and
  paginated tables), for the last week, the last month or all time
  (`/api/export/csv`, `/api/export/pdf`).
- **Added** settings to show or hide each of the session table's 13 columns,
  saved across sessions.
- **Added** a calendar and a task list beside the timer, each optional, with
  month navigation and status changes from the timer page.
- **Changed** task status updates to apply instantly everywhere.

## 0.9.0 (2026-01-08)

- **Added** a drag-and-drop Kanban board with optimistic updates.
- **Added** timer persistence: a running timer survives refreshes and
  closed tabs.
- **Added** a draggable floating timer that remembers its position.

## 0.8.0 (2026-01-08)

- **Added** a global timer that keeps running across the app, with a
  minimised view.
- **Added** a frosted-glass overlay and smoother transitions.
- **Improved** the timer controls on phones.

## 0.7.0 (2026-01-08)

- **Added** an analytics dashboard with charts and trends.
- **Added** an interactive study timer that saves sessions automatically (a
  new `StudySession` table).
- **Fixed** errors when saving sessions.

## 0.6.0 (2026-01-08)

- **Added** recurring study hours linked to subjects, shown on the calendar.
- **Fixed** the edit buttons and forms not filling in.
- **Changed** the dashboard and calendar to one card design.

## 0.5.0 (2026-01-08)

- **Added** subjects with custom colours, and expandable subject views
  showing their tasks and events.
- **Added** inline task status updates.
- **Changed** the UI to a frosted-glass look.
- **Fixed** dropdowns being clipped (they now render in a portal).

## 0.4.2 (2026-01-08)

- **Fixed** the task API routes (listing and creating tasks) and their
  Next.js 15 params.

## 0.4.1 (2026-01-08)

- **Fixed** Next.js 15 build errors: route params are now awaited, the
  package is an ES module, and the Turbopack config moved to `turbopack`.

## 0.4.0 (2026-01-08)

- **Added** the calendar: create events, see tasks on it, and edit or
  delete tasks and events.
- **Fixed** the Vercel build (React type versions aligned).

## 0.3.0 (2026-01-08)

- **Added** the dashboard layout and task status indicators.
- **Added** the signed-in user's name and avatar to the header.
- **Changed** the theme to one consistent green.

## 0.2.0 (2026-01-08)

- **Added** light and dark modes with a toggle in the header.
- **Changed** the header's layout and spacing.

## 0.1.0 (2026-01-08)

- Project set up: Next.js 15 (App Router) and TypeScript, Tailwind CSS,
  Prisma with Supabase Postgres, and Better Auth with Google sign-in.
