import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://s-pi-c.com";
// Configured via environment (see .env.example). Never hardcode credentials.
const SHOPIFY_STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_DOMAIN}/api/2025-07/graphql.json`;
const SHOPIFY_STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const STATIC_ROUTES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/productos", changefreq: "weekly", priority: "0.9" },
  { path: "/nosotros", changefreq: "monthly", priority: "0.7" },
  { path: "/galeria", changefreq: "monthly", priority: "0.7" },
  { path: "/contacto", changefreq: "monthly", priority: "0.6" },
  { path: "/faq", changefreq: "monthly", priority: "0.6" },
  { path: "/politicas", changefreq: "monthly", priority: "0.5" },
  { path: "/aviso-privacidad", changefreq: "monthly", priority: "0.5" },
  { path: "/unete", changefreq: "monthly", priority: "0.7" },
];

async function fetchProductHandles(): Promise<string[]> {
  try {
    const response = await fetch(SHOPIFY_STOREFRONT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({
        query: `
          query SitemapProducts($first: Int!) {
            products(first: $first) {
              edges {
                node {
                  handle
                }
              }
            }
          }
        `,
        variables: { first: 100 },
      }),
    });

    if (!response.ok) return [];

    const json = (await response.json()) as {
      data?: { products?: { edges?: Array<{ node?: { handle?: string } }> } };
      errors?: Array<{ message: string }>;
    };

    if (json.errors || !json.data?.products?.edges) return [];

    return json.data.products.edges
      .map((edge) => edge.node?.handle)
      .filter((handle): handle is string => !!handle);
  } catch {
    return [];
  }
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const productHandles = await fetchProductHandles();

        const entries: SitemapEntry[] = [
          ...STATIC_ROUTES,
          ...productHandles.map((handle) => ({
            path: `/producto/${handle}`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
