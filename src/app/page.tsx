import type { Metadata } from "next"
import { HomePage } from "@/components/home-page"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: site.name,
  url: site.url,
  description: site.description,
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Web",
  author: { "@type": "Person", name: site.author.name, url: site.author.url },
  creator: { "@type": "Person", name: site.author.name, url: site.author.url },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomePage />
    </>
  )
}
