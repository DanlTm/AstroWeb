import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Vercel gives the public domain in the build. SITE_URL is for another host.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (domain ? `https://${domain}` : "http://localhost:4321");

export default defineConfig({
  site,
  integrations: [react()],
});
