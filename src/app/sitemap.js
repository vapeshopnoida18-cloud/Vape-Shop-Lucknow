import { PRODUCTS } from "../data/products.js";
import { LUCKNOW_LOCATIONS, CATEGORY_PAGES } from "../data/locations.js";
import { SITE_URL, absoluteUrl } from "../lib/site.js";

const LAST_MODIFIED = new Date("2026-12-09T00:00:00.000Z");

export default function sitemap() {
  // 1. Static Core Pages
  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/vaping-awareness-lucknow"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // 2. Category Pages
  const categoryRoutes = CATEGORY_PAGES.map((cat) => ({
    url: absoluteUrl(`/category/${cat.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // 3. Lucknow Location / Area Pages for Local SEO Ranking
  const locationRoutes = LUCKNOW_LOCATIONS.map((loc) => ({
    url: absoluteUrl(`/location/${loc.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // 4. Dynamic Product Detail Routes
  const productRoutes = PRODUCTS.map((product) => ({
    url: absoluteUrl(`/product/${product.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...locationRoutes,
    ...productRoutes,
  ];
}
