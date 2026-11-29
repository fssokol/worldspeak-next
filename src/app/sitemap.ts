import type { MetadataRoute } from "next"
import { coursePages } from "@/data/coursePages"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://worldspeak.pl"

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/wilanow`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${siteUrl}/mokotow` },
    ...coursePages.map(course => ({ url: `${siteUrl}/kursy/${course.slug}` })),
    {
      url: `${siteUrl}/polityka-prywatnosci`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/rodo`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
