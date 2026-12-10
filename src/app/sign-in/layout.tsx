import type { Metadata } from "next"
import { openGraphBase, site } from "@/lib/site"

const description =
  "Sign in to FocusFlow with Google to reach your tasks, subjects, calendar and study timer."

export const metadata: Metadata = {
  title: "Sign in",
  description,
  alternates: { canonical: "/sign-in" },
  openGraph: { ...openGraphBase, title: `Sign in | ${site.name}`, description, url: "/sign-in" },
  twitter: { card: "summary_large_image", title: `Sign in | ${site.name}`, description },
}

export default function SignInLayout({ children }: { children: React.ReactNode }) {
  return children
}
