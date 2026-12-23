import type { MetadataRoute } from "next";
import { getJSONSafe, type BlogPage } from "@/lib/api";

const BASE = "https://nesmainfrastructure.com";

const PAGES = [
  "/",
  "/about",
  "/solutions",
  "/solutions/infrastructure",
  "/solutions/technology",
  "/projects",
  "/media",
  "/careers",
  "/investors",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = PAGES.map((path) => ({ url: `${BASE}${path === "/" ? "" : path}` }));
  // Media articles from the CMS; if the API is down the sitemap still lists the main pages.
  // The API returns at most 50 per page, so walk every page.
  const slugs: string[] = [];
  for (let page = 1; page <= 50; page++) {
    const res = await getJSONSafe<BlogPage>(`/blogs/?category=all&page_size=50&page=${page}`);
    slugs.push(...(res?.results ?? []).map((post) => post.slug));
    if (!res?.next_page) break;
  }
  const articles = slugs.map((slug) => ({ url: `${BASE}/media/${slug}` }));
  return [...pages, ...articles];
}
