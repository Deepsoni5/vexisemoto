import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { defineQuery } from "next-sanity";

const BASE_URL = "https://vexisemoto.com";

// ─── Static routes ────────────────────────────────────────────────────────────
// priority: how important relative to other pages (1.0 = most important)
// changeFrequency: hint to crawlers how often the page changes

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1.0,
  },
  {
    url: `${BASE_URL}/blog`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/about`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/contact`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/dealership`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/faq`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  },
];

// ─── Sanity queries (lightweight — slug + date only) ──────────────────────────

const BLOG_SLUGS_QUERY = defineQuery(`
  *[_type == "blog" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }
`);

const PRODUCT_SLUGS_QUERY = defineQuery(`
  *[_type == "product" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }
`);

// ─── Sitemap generator ────────────────────────────────────────────────────────

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch blog and product slugs in parallel
  const [blogs, products] = await Promise.all([
    client.fetch(BLOG_SLUGS_QUERY),
    client.fetch(PRODUCT_SLUGS_QUERY),
  ]);

  // Blog detail pages  →  /blog/[slug]
  const blogRoutes: MetadataRoute.Sitemap = (blogs ?? []).map(
    (post: { slug: string; _updatedAt: string }) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })
  );

  // Product detail pages  →  /products/[slug]
  const productRoutes: MetadataRoute.Sitemap = (products ?? []).map(
    (product: { slug: string; _updatedAt: string }) => ({
      url: `${BASE_URL}/products/${product.slug}`,
      lastModified: new Date(product._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })
  );

  return [...STATIC_ROUTES, ...blogRoutes, ...productRoutes];
}
