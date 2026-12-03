import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { LEGAL_LAST_UPDATED_ISO, SITE_URL } from "@/lib/utils";
import { REDIRECTED_SLUGS } from "@/lib/redirects";

// Built per request so new posts appear without a redeploy.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = SITE_URL;
  const staticLastMod = new Date(LEGAL_LAST_UPDATED_ISO);

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}`,
      lastModified: staticLastMod,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/cookies`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/disclaimer`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/author/marceline-avila`,
      lastModified: staticLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  try {
    // Dynamic post routes (only published)
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    });

    const postRoutes: MetadataRoute.Sitemap = posts.filter((post) => !REDIRECTED_SLUGS.has(post.slug)).map((post) => ({
      url: `${siteUrl}/guide/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    // Dynamic category routes
    const categories = await prisma.category.findMany({
      where: { posts: { some: { status: "PUBLISHED" } } },
      select: { slug: true, updatedAt: true },
    });

    const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
      url: `${siteUrl}/category/${cat.slug}`,
      lastModified: cat.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...postRoutes, ...categoryRoutes];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return staticRoutes;
  }
}

