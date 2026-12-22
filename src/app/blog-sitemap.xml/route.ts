import { getPublishedBlogPosts } from "@/data/blogData";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  const entries = getPublishedBlogPosts()
    .map(
      (post) => `  <url>
    <loc>${SITE_CONFIG.url}/blog/${encodeURIComponent(post.slug)}/</loc>
    <lastmod>${post.lastModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}