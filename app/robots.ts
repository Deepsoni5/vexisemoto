import type { MetadataRoute } from "next";

const BASE_URL = "https://vexisemoto.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep admin, studio, API, and checkout internals out of the index
        disallow: [
          "/admin/",
          "/studio/",
          "/api/",
          "/checkout/",
          "/orders/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
