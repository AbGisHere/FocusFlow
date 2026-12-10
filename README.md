# FocusFlow

![Version](https://img.shields.io/badge/version-1.0.1-green.svg)
![Status](https://img.shields.io/badge/status-live-success.svg)

> A productivity dashboard for students: tasks, subjects, a calendar and a study timer in one place.

**Live:** [focusflow.abgupta.me](https://focusflow.abgupta.me) · **Changes:** [CHANGELOG.md](CHANGELOG.md)

---

## About

Keeping tasks, deadlines and study time in separate apps (or scattered notes)
makes it hard to see what's next. FocusFlow puts them together behind one
Google sign-in: a task board, subjects with their own colours, a calendar of
events and recurring study hours, and a timer that records every session so
the analytics can show where the time went.

## Features

**Tasks**
- Tasks with a title, description, priority (high, medium, low) and due date
- A Kanban board (Pending, In Progress, Completed): drag a card between columns to change its status, with optimistic updates
- Status changes inline from any list, through colour-coded dropdowns

**Subjects and calendar**
- Subjects with custom colours; open one to see its tasks and events, and update task status from there
- A month calendar holding events, tasks and recurring study hours linked to subjects

**Study timer**
- A session timer with pause and resume that saves each session automatically
- Keeps running while you use the rest of the app: minimise it to a floating timer you can drag anywhere (it snaps to corners and stays on screen)
- Survives refreshes and closed tabs
- A full-screen timer page with an optional calendar and task list beside it
- Ambient sound while you work (Rain, Ocean Waves, Forest, Fireplace, White Noise), streamed from Supabase Storage, with volume and mute

**Analytics and export**
- Charts and trends of study hours and completed tasks
- A session table whose 13 columns can each be shown or hidden; the choice is saved
- Export sessions as CSV or a landscape PDF report, for the last week, the last month or all time

**Everywhere**
- Light and dark themes that follow the system
- A responsive layout, from phones to wide desktops

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 3 (+ typography), Lucide icons |
| Data | PostgreSQL on Supabase, Prisma 5 |
| Auth | Better Auth with Google OAuth |
| Charts and export | Recharts; jsPDF and html2canvas |
| Hosting | Vercel |

## Getting started

You'll need Node.js 18+, a Supabase project (Postgres, plus Storage for the
ambient sounds) and a Google Cloud OAuth client.

```bash
git clone https://github.com/AbGisHere/FocusFlow.git
cd FocusFlow
npm install
```

Create `.env` in the project root:

```env
# Supabase Postgres connection string
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"

# Better Auth (generate the secret with: openssl rand -base64 32)
BETTER_AUTH_SECRET="..."
BETTER_AUTH_URL="http://localhost:3000"

# Google OAuth client
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."

NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Create the tables, then start the app:

```bash
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Google OAuth

In the [Google Cloud Console](https://console.cloud.google.com/), create an
OAuth client ID (type: Web application) and add this authorised redirect URI:

```
http://localhost:3000/api/auth/callback/google
```

Add the production one too (`https://your-domain/api/auth/callback/google`)
when you deploy.

### Deploying

On Vercel, import the repository and set the same variables, with
`BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` pointing at the production
domain.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:push` | Push the schema to the database |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
src/
├── app/
│   ├── api/            # auth, tasks, events, subjects, calendar, study-hours,
│   │                   # study-sessions, analytics, export (csv, pdf)
│   ├── dashboard/      # overview, tasks, subjects, calendar, analytics, settings
│   ├── timer/[id]/     # the full-screen timer
│   ├── study-session/[id]/
│   ├── sign-in/
│   ├── page.tsx        # landing page (metadata and JSON-LD; the page itself is in components/)
│   └── robots.ts, sitemap.ts, opengraph-image.tsx, icon.svg
├── components/         # landing page, dashboard shell, header, profile menu, theme toggle,
│                       # minimised timer, music player
├── contexts/           # theme and timer state
└── lib/                # Better Auth (server and client), Prisma client, version, site facts
prisma/schema.prisma    # users and auth, tasks, subjects, events, study sessions
middleware.ts           # route protection (a lightweight cookie check, edge-safe)
```

---

<div align="center">
  <p>Built by <a href="https://abgupta.me">Abhinav Gupta</a></p>
</div>
