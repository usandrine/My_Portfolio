import type { MetadataRoute } from "next"
import { site } from "./data"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${site.cv}`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
  ]
}
