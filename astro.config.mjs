// @ts-check
import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const rawSiteUrl = process.env.SITE_URL?.trim();
const site =
  rawSiteUrl && /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : undefined;

const isDev = process.argv.includes("dev");

export default defineConfig({
  ...(site ? { site } : {}),
  output: "server",
  ...(isDev ? {} : { adapter: netlify() }),
  compressHTML: true,
  integrations: [react()],
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
