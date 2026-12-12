import type { MetadataRoute } from "next";
import { site } from "@/content/home";
import { getPublishedPosts } from "@/lib/server/blog";

// Public pages only. /admin and /api are kept out (and disallowed in robots.ts).
const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/coaching-programs", priority: 0.9, changeFrequency: "monthly" },
  { path: "/coaching-programs/group-coaching", priority: 0.8, changeFrequency: "monthly" },
  { path: "/coaching-programs/one-on-one-coaching", priority: 0.8, changeFrequency: "monthly" },
  { path: "/coaching-programs/experience-the-difference", priority: 0.8, changeFrequency: "monthly" },
  { path: "/friday-call", priority: 0.8, changeFrequency: "weekly" },
  { path: "/why-mike", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path === "/" ? "" : p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
