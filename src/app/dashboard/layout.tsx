import type { Metadata } from "next"
import { DashboardShell } from "@/components/dashboard-shell"
import { privateRobots } from "@/lib/site"

export const metadata: Metadata = {
  title: "Dashboard",
  robots: privateRobots,
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
