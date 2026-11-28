import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://saevid.ikerguerra.es",
  output: "static",
  adapter: node({ mode: "standalone" }),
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
