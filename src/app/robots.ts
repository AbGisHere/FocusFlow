import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

// Every crawler, AI ones included, may read the public pages; the API and
// the signed-in app stay out.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard", "/study-session/", "/timer/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
