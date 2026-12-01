import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const siteUrl =
  process.env.PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://saevid.ikerguerra.es");

export default defineConfig({
  site: siteUrl,
  output: "static",
  adapter: process.env.VERCEL ? vercel() : node({ mode: "standalone" }),
  security: {
    checkOrigin: false,
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith("/404") &&
        !page.endsWith("/404/") &&
        !page.includes("/admin") &&
        !page.includes("/carrito") &&
        !page.includes("/cart") &&
        !page.includes("/checkout"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
