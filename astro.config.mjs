// @ts-check
import { defineConfig, envField } from "astro/config";

import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

import vercel from "@astrojs/vercel";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.rafaelmeza.dev",
  output: "server",
  // The dev toolbar sits over the home page's bottom link; keep it off.
  devToolbar: { enabled: false },
  integrations: [
    tailwind(),
    icon(),
    react(),
    // Public pages only: the dashboard (/users, /projects) and /api stay out.
    sitemap({
      filter: (page) => !/\/(users|projects|api)(\/|$)/.test(new URL(page).pathname),
      // Same URLs as the canonical links: no trailing slash except on the home page.
      serialize: (item) => ({ ...item, url: item.url.replace(/([^/])\/$/, "$1") }),
    }),
  ],
  adapter: vercel(),
  build: {
    inlineStylesheets: "always",
  },
  env: {
    schema: {
      SUPABASE_URL: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
      SUPABASE_ANON_KEY: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },
});
