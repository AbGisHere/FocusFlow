import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/contexts/theme-context"
import { TimerProvider } from "@/contexts/timer-context"
import { SettingsProvider } from "@/contexts/settings-context"
import { MusicProvider } from "@/contexts/music-context"
import { MinimizedTimer } from "@/components/minimized-timer"
import { AuthenticatedBackgroundMusic } from "@/components/authenticated-background-music"
import { openGraphBase, site } from "@/lib/site"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  openGraph: {
    ...openGraphBase,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="system">
          <SettingsProvider>
            <MusicProvider>
              <TimerProvider>
                {children}
                <MinimizedTimer />
              </TimerProvider>
            </MusicProvider>
          </SettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
