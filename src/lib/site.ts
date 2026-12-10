// Facts the metadata, share image, robots, sitemap and JSON-LD share.
export const site = {
  name: "FocusFlow",
  url: "https://focusflow.abgupta.me",
  title: "FocusFlow - Productivity Dashboard for Students",
  description:
    "A productivity dashboard for students: tasks on a Kanban board, subjects, a calendar of events and a study timer with analytics, behind one Google sign-in.",
  author: { name: "Abhinav Gupta", url: "https://abgupta.me" },
} as const

// Open Graph fields every route repeats when it sets its own og:url
// (Next replaces openGraph whole, it doesn't merge it).
export const openGraphBase = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
} as const

// Signed-in pages: kept out of search results.
export const privateRobots = { index: false, follow: false } as const
