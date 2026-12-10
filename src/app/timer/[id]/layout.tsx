import type { Metadata } from "next"
import { privateRobots } from "@/lib/site"

export const metadata: Metadata = {
  title: "Timer",
  robots: privateRobots,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
