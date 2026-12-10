import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

// The public routes only: the rest sits behind Google sign-in.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/sign-in`, changeFrequency: "yearly", priority: 0.5 },
  ]
}
