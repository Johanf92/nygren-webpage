import type { MetadataRoute } from "next";

const siteUrl = "https://carolinenygren.no";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl + "/", changeFrequency: "monthly", priority: 1 },
    { url: siteUrl + "/bestill", changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl + "/kontakt", changeFrequency: "monthly", priority: 0.7 },
  ];
}
