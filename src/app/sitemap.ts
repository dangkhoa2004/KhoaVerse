import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

/** Sitemap cần URL tuyệt đối nên chỉ có nội dung khi đã cấu hình domain. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [{ url: siteUrl, priority: 1 }, ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}`, priority: 0.8 }))];
}
